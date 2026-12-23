import re
from urllib.parse import urlparse
from werkzeug.datastructures import FileStorage

EMAIL_REGEX = re.compile(r'^[A-Za-z0-9._%+\-]+@[A-Za-z0-9.\-]+\.[A-Za-z]{2,}$')
SLUG_REGEX = re.compile(r'[^a-z0-9]+')
PDF_HEADER_REGEX = re.compile(rb'^%PDF-\d\.\d')


def is_valid_email(value: str) -> bool:
    if not value or len(value) > 160:
        return False
    return bool(EMAIL_REGEX.match(value.strip()))


def is_safe_url(value: str) -> bool:
    if not value or not value.strip():
        return True
    cleaned = value.strip()
    if cleaned.startswith('/'):
        return not cleaned.startswith('//')
    parsed = urlparse(cleaned)
    return parsed.scheme in {'http', 'https'} and bool(parsed.netloc)


def sanitize_text(value: str, max_length: int = 5000) -> str:
    if value is None:
        return ''
    text = str(value).strip()
    return text[:max_length]


def slugify(value: str) -> str:
    lowered = value.strip().lower()
    slug = SLUG_REGEX.sub('-', lowered).strip('-')
    return slug or 'project'


def allowed_extension(filename: str, allowed_set: set[str]) -> bool:
    if not filename or '.' not in filename:
        return False
    ext = filename.rsplit('.', 1)[1].lower()
    return ext in allowed_set


def _detect_media_format(header: bytes) -> tuple[str, str] | tuple[None, None]:
    """Identify image or PDF format strictly by magic bytes (file signature)."""
    if header.startswith(b'\x89PNG\r\n\x1a\n'):
        return 'png', 'image/png'
    if header.startswith(b'\xff\xd8\xff'):
        return 'jpg', 'image/jpeg'
    if len(header) >= 12 and header[:4] == b'RIFF' and header[8:12] == b'WEBP':
        return 'webp', 'image/webp'
    if PDF_HEADER_REGEX.match(header):
        return 'pdf', 'application/pdf'
    return None, None


def validate_uploaded_media(
    file: FileStorage,
    media_type: str,
    allowed_extensions: set[str],
    allowed_mimes: set[str],
    max_bytes: int,
) -> tuple[tuple[str, str] | None, str | None]:
    """Validate extension, declared MIME, size, and actual magic bytes of an upload.

    Returns ((canonical_ext, canonical_mime), error_message).
    """
    filename = file.filename or ''
    if not allowed_extension(filename, allowed_extensions):
        return None, f"Unsupported file extension. Allowed: {', '.join(sorted(allowed_extensions))}"

    declared_ext = filename.rsplit('.', 1)[1].lower()
    declared_mime = (file.mimetype or '').split(';')[0].strip().lower()
    if declared_mime and declared_mime not in allowed_mimes and declared_mime != 'application/octet-stream':
        return None, f'Unsupported MIME type: {declared_mime}.'

    stream = file.stream
    stream.seek(0, 2)
    size = stream.tell()
    stream.seek(0)

    if size == 0:
        return None, 'Uploaded file is empty.'
    if size > max_bytes:
        max_mb = max_bytes // (1024 * 1024)
        return None, f'File exceeds the maximum allowed size ({max_mb} MB).'

    header = stream.read(16)
    stream.seek(0)

    detected_ext, detected_mime = _detect_media_format(header)
    if not detected_ext or not detected_mime:
        return None, 'File content does not match a valid image or PDF signature.'

    if media_type == 'resume':
        if detected_ext != 'pdf':
            return None, 'Uploaded file is not a valid PDF document.'
    else:
        if detected_ext not in {'png', 'jpg', 'webp'}:
            return None, 'Uploaded file is not a valid PNG, JPEG, or WebP image.'
        # Prevent extension mismatch (e.g. JPEG disguised as .png)
        normalized_declared = 'jpg' if declared_ext == 'jpeg' else declared_ext
        if normalized_declared != detected_ext:
            return None, 'File extension does not match actual image format.'

    return (detected_ext, detected_mime), None
