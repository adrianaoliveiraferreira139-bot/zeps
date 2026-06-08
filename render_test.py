import json
import urllib.request
import urllib.error

url = 'https://api.render.com/v1/services'
data = json.dumps({
    'type': 'web_service',
    'ownerID': 'tea-d8gt57d7vvec73convvg',
    'name': 'zeps-server-test',
    'serviceDetails': {
        'runtime': 'docker',
        'dockerfilePath': 'server/Dockerfile',
        'rootDir': '.',
        'buildCommand': 'npm install && npm run build',
        'startCommand': 'node server/index.js'
    }
}).encode('utf-8')
print('PAYLOAD:', data.decode('utf-8'))
req = urllib.request.Request(url, data=data, method='POST')
req.add_header('Authorization', 'Bearer rnd_U6q7W2vfm2155VDqI7afbW9cX8ep')
req.add_header('Content-Type', 'application/json')
req.add_header('Accept', 'application/json')

try:
    with urllib.request.urlopen(req) as r:
        print(r.status)
        print(r.read().decode('utf-8'))
except urllib.error.HTTPError as e:
    print('STATUS', e.code)
    print(e.read().decode('utf-8'))
