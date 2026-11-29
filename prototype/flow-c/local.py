"""Офлайн-копия прототипа: подставляет React, ReactDOM и htm прямо в HTML (без интернета и CDN).
Нужны пакеты из npm — один раз в папке prototype/flow-c:
    npm i --no-save react@18.3.1 react-dom@18.3.1 htm@3.1.1
Запуск:
    python3 build.py && python3 local.py sdelka-flow-c.html local.html
Путь к node_modules можно задать переменной LIBS (по умолчанию ./node_modules рядом со скриптом)."""
import os, re, sys
here = os.path.dirname(os.path.abspath(__file__))
m = os.environ.get('LIBS', os.path.join(here, 'node_modules')) + '/'
src = sys.argv[1] if len(sys.argv) > 1 else os.path.join(here, 'sdelka-flow-c.html')
dst = sys.argv[2] if len(sys.argv) > 2 else os.path.join(here, 'local.html')
out = open(src, encoding='utf-8').read()
libs = {'react/18.3.1/umd/react.production.min.js': m + 'react/umd/react.production.min.js',
        'react-dom/18.3.1/umd/react-dom.production.min.js': m + 'react-dom/umd/react-dom.production.min.js',
        'htm@3.1.1/dist/htm.umd.js': m + 'htm/dist/htm.umd.js'}
for k, v in libs.items():
    if not os.path.exists(v):
        sys.exit('Нет файла ' + v + ' — выполните: npm i --no-save react@18.3.1 react-dom@18.3.1 htm@3.1.1')
    out = re.sub(r'<script src="[^"]*' + re.escape(k) + r'"></script>', lambda _: '<script>' + open(v, encoding='utf-8').read() + '</script>', out)
open(dst, 'w', encoding='utf-8').write('<!doctype html><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">' + out)
print('Готово:', dst)
