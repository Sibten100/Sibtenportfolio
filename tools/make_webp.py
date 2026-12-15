"""Make WebP copies of every JPG under images/ (and 600px and 900px card sizes for images/thumbs).
Run after adding images:  pip install pillow && python3 tools/make_webp.py
The site serves the .webp files; keep the .jpg files (full-size links and share previews use them)."""
import os, glob
from PIL import Image
for f in glob.glob('images/**/*.jpg', recursive=True) + glob.glob('notes/covers/*.jpg'):
    w = os.path.splitext(f)[0] + '.webp'
    if os.path.exists(w) and os.path.getmtime(w) >= os.path.getmtime(f):
        continue
    im = Image.open(f).convert('RGB')
    im.save(w, 'WEBP', quality=80, method=6)
    if f.startswith('images/thumbs/'):
        for size in (600, 900):
            im.resize((size, round(im.height * size / im.width)), Image.LANCZOS).save(os.path.splitext(f)[0] + f'-{size}.webp', 'WEBP', quality=78, method=6)
    print('made', w)
