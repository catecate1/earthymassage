"""Read-only live regression checks: python3 tests/security/owner_status_test.py."""
import json
import re
import unittest
import uuid
from pathlib import Path
from urllib.error import HTTPError
from urllib.request import Request, urlopen

config = dict(re.findall(r'^(VITE_SUPABASE_(?:URL|PUBLISHABLE_KEY))=["\']?([^"\'\n]+)', Path('.env').read_text(), re.M))


def request(path, body=None):
    headers = {
        'apikey': config['VITE_SUPABASE_PUBLISHABLE_KEY'],
        'Content-Type': 'application/json',
    }
    req = Request(config['VITE_SUPABASE_URL'] + path, headers=headers,
                  data=json.dumps(body).encode() if body is not None else None)
    try:
        with urlopen(req, timeout=20) as response:
            return response.status, json.load(response)
    except HTTPError as error:
        return error.code, json.load(error)


class OwnerStatusSecurity(unittest.TestCase):
    def test_anonymous_visitors_cannot_read_owner_records(self):
        status, _ = request('/rest/v1/owner_status?select=*')
        self.assertIn(status, (401, 403))

    def test_public_chat_receives_only_availability_and_its_messages(self):
        status, data = request('/functions/v1/visitor', {
            'action': 'poll', 'token': str(uuid.uuid4()),
        })
        self.assertEqual(status, 200)
        self.assertEqual(set(data), {'online', 'messages'})
        self.assertIsInstance(data['online'], bool)
        self.assertEqual(data['messages'], [])


if __name__ == '__main__':
    unittest.main()