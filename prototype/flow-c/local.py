import re,sys
m='/tmp/claude-0/-home-claude/1ee23562-19ce-555b-af99-cf86d0adea10/scratchpad/smoke/node_modules/'
out=open(sys.argv[1]).read()
libs={'react/18.3.1/umd/react.production.min.js':m+'react/umd/react.production.min.js','react-dom/18.3.1/umd/react-dom.production.min.js':m+'react-dom/umd/react-dom.production.min.js','htm@3.1.1/dist/htm.umd.js':m+'htm/dist/htm.umd.js'}
for k,v in libs.items(): out=re.sub(r'<script src="[^"]*'+re.escape(k)+'"></script>',lambda _:'<script>'+open(v).read()+'</script>',out)
open(sys.argv[2],'w').write('<!doctype html><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">'+out)
