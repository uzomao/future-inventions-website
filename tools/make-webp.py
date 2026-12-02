#!/usr/bin/env python3
"""Make resized WebP copies of the images the site uses.

Originals are never changed. Run from anywhere after adding images:
    python3 tools/make-webp.py
Needs cwebp (brew install webp). Writes assets/img/ and assets/images.js.
"""
import json, os, re, shutil, struct, subprocess, sys, tempfile
from urllib.parse import unquote

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
OUT = os.path.join(ROOT, 'assets', 'img')
EXT = r'\.(?:jpe?g|png)'

def read(path):
    with open(path, encoding='utf-8') as f:
        return f.read()

def refs():
    found = set()
    # Images written into the pages and shared script (either the original or an earlier copy).
    for name in os.listdir(ROOT):
        if name.endswith('.html'):
            found.update(re.findall(r'(?:src)="(/images/[^"]+%s|assets/photos/[^"]+%s)"' % (EXT, EXT), read(os.path.join(ROOT, name)), re.I))
    found.add('/images/logo-future-inventions.png')
    for name in os.listdir(os.path.join(ROOT, 'assets', 'photos')):
        found.add('assets/photos/' + name)
    # Keep earlier entries: pages already pointing at a copy no longer name the original.
    listing = os.path.join(ROOT, 'assets', 'images.js')
    if os.path.isfile(listing):
        found.update(k for k in re.findall(r'^ "([^"]+)":', read(listing), re.M) if os.path.isfile(source(k)))
    # Images named in the content files.
    for folder in ('_sessions', '_pages', '_projects'):
        for name in os.listdir(os.path.join(ROOT, folder)):
            if not name.endswith('.json'):
                continue
            data = json.loads(read(os.path.join(ROOT, folder, name)))
            if data.get('thumbnail'):
                found.add(data['thumbnail'])
            # The school page hides the images in its resource lists.
            if name != 'community-technology-school.json':
                found.update(re.findall(r'!\[[^\]]*\]\(\s*([^)\s]+)', str(data.get('body', ''))))
    return sorted(r for r in found if re.search(EXT + '$', r, re.I) and not r.startswith('http'))

def source(ref):
    path = unquote(ref)
    return os.path.join(ROOT, path.lstrip('/')) if path.startswith(('/', 'images/')) else os.path.join(ROOT, path)

def exact_case(path):
    while path != ROOT:
        parent, name = os.path.split(path)
        if name not in os.listdir(parent):
            return False
        path = parent
    return True

def orientation(path):
    with open(path, 'rb') as f:
        data = f.read(256 * 1024)
    i = data.find(b'Exif\0\0')
    if not data.startswith(b'\xff\xd8') or i < 0:
        return 1
    t = data[i + 6:]
    e = '<' if t[:2] == b'II' else '>'
    off = struct.unpack(e + 'I', t[4:8])[0]
    for k in range(struct.unpack(e + 'H', t[off:off + 2])[0]):
        entry = t[off + 2 + 12 * k:off + 14 + 12 * k]
        if struct.unpack(e + 'H', entry[:2])[0] == 0x112:
            return struct.unpack(e + 'H', entry[8:10])[0]
    return 1

def size(path):
    out = subprocess.check_output(['sips', '-g', 'pixelWidth', '-g', 'pixelHeight', path], text=True)
    return tuple(int(v) for v in re.findall(r'pixel(?:Width|Height): (\d+)', out))

def limit(ref):
    if 'logo' in ref or 'sankofa' in ref:
        return 600
    return 1200 if 'cutouts' in ref else 1600

def main():
    if not shutil.which('cwebp'):
        sys.exit('cwebp not found: brew install webp')
    mapping, taken, before, after = {}, {}, 0, 0
    for ref in refs():
        src = source(ref)
        if not os.path.isfile(src) or not exact_case(src):
            print('MISSING or wrong letter case:', ref)
            continue
        key = ref if ref.startswith(('/', 'assets/')) else '/' + ref
        sub = re.sub(r'^/?(images|assets)/', '', unquote(key))
        stem = os.path.splitext(sub)[0].replace(' ', '-')
        if stem in taken and taken[stem] != src:
            stem += '-' + os.path.splitext(src)[1][1:].lower()
        taken[stem] = src
        dest = os.path.join(OUT, stem + '.webp')
        os.makedirs(os.path.dirname(dest), exist_ok=True)
        with tempfile.TemporaryDirectory() as tmp:
            work = src
            turn = orientation(src)
            if turn != 1:
                work = os.path.join(tmp, 'turned' + os.path.splitext(src)[1])
                shutil.copy(src, work)
                ops = {2: ['-f', 'horizontal'], 3: ['-r', '180'], 4: ['-f', 'vertical'], 6: ['-r', '90'], 8: ['-r', '270']}[turn]
                subprocess.check_call(['sips'] + ops + [work], stdout=subprocess.DEVNULL)
                print('rotated to match camera setting:', ref)
            w, h = size(work)
            args = ['cwebp', '-quiet', '-q', '80', '-alpha_q', '90', '-m', '6', '-metadata', 'icc']
            top = limit(ref)
            if max(w, h) > top:
                args += ['-resize'] + ([str(top), '0'] if w >= h else ['0', str(top)])
            subprocess.check_call(args + [work, '-o', dest])
        before += os.path.getsize(src)
        after += os.path.getsize(dest)
        mapping[key] = '/assets/img/' + stem + '.webp'
    with open(os.path.join(ROOT, 'assets', 'images.js'), 'w', encoding='utf-8') as f:
        f.write('// Made by tools/make-webp.py: original image -> smaller WebP copy.\n')
        f.write('window.FI_IMAGES = ' + json.dumps(mapping, indent=1, sort_keys=True) + ';\n')
    # Point images written straight into the pages at their copies.
    for name in os.listdir(ROOT):
        if name.endswith('.html'):
            path = os.path.join(ROOT, name)
            html = new = read(path)
            for key, copy in mapping.items():
                new = new.replace('src="%s"' % key, 'src="%s"' % copy)
            if new != html:
                with open(path, 'w', encoding='utf-8') as f:
                    f.write(new)
    print('%d images: %.1f MB -> %.1f MB' % (len(mapping), before / 1e6, after / 1e6))

main()
