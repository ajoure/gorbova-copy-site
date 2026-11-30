import base64,hashlib,json,re,subprocess
from pathlib import Path
root=Path('.')
manifest=json.loads(Path('qa-artifact-manifest.json').read_text())
operational={'.github/workflows/closed-preview-guard.yml','.github/verify_qa_artifact.py','qa-artifact-manifest.json'}
tracked=set(subprocess.check_output(['git','ls-files'],text=True).splitlines())
assert tracked==set(manifest)|operational,'unexpected artifact files'
for name,digest in manifest.items():
 p=root/name;assert p.is_file() and not p.is_symlink()
 data=p.read_bytes();assert hashlib.sha256(data).hexdigest()==digest,'artifact hash drift'
 assert not any(part in {'test-data','.well-known'} for part in p.parts)
 assert p.suffix.lower() not in {'.xlsx','.xls','.csv','.sql','.zip','.gz','.bak'}
 assert b'hdjgkjceownmmnrqqtuz' not in data,'source backend reference'
 assert b'-----BEGIN PRIVATE KEY' not in data and b'-----BEGIN RSA PRIVATE KEY' not in data
 for token in re.findall(rb'eyJ[A-Za-z0-9_-]+[.]eyJ[A-Za-z0-9_-]+[.][A-Za-z0-9_-]+',data):
  part=token.split(b'.')[1];payload=json.loads(base64.urlsafe_b64decode(part+b'='*((4-len(part)%4)%4)))
  assert payload.get('role')=='anon' and payload.get('ref')=='ypwsuumurrtkxatoyqhk','private/foreign JWT'
v=json.loads(Path('copy-version.json').read_text())
assert v['source_sha']=='8f3388b634eec7d9df9570a5888ff6285ccddf26'
assert re.fullmatch('[a-f0-9]{40}',v['copy_tool_sha'])
assert v['access_mode']=='qa' and v['noindex'] is True and v['private_keys_present'] is False
assert v['app_host']=='https://new.gorbova.by' and v['canonical_payment_host']==v['app_host']
assert re.fullmatch('[a-f0-9]{64}',v['qa_gate_sha256'])
assert v['auth_ingress_verifier_passed'] is True
assert v['auth_ingress_verifier_sha256']=='dc4632003df7686dc96706fb72c45e78bc3672f977219b34dfcee5506b575ae7'
assert 'dist' not in v and 'published' not in v
assert Path('CNAME').read_text()=='new.gorbova.by\n'
assert Path('robots.txt').read_text()=='User-agent: *\nDisallow: /\n'
html=Path('index.html').read_text();assert 'noindex, nofollow' in html
assert Path('404.html').read_text()==html
scripts='\n'.join(p.read_text() for p in Path('assets').glob('*.js'))
for marker in ['copy_preview_is_qa_user','copy_qa_run','http://127.0.0.1:8772','gorbova-copy-qa-verify','QA: просмотр админки','QA: личный кабинет']:
 assert marker in scripts,'QA boundary missing'
print('PASS: immutable QA artifact, noindex, target-only anon credential; native gates verified separately')
