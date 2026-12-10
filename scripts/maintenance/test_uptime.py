"""Validate incident transitions without sending notifications or changing repository data."""

import unittest
from unittest.mock import Mock

from uptime import BOT, update


class IncidentTest(unittest.TestCase):
    marker = "<!-- benkai-production-uptime-v1 -->"

    def update(self, call, healthy):
        update(call, self.marker, "Production test", healthy, "https://github.example/run")

    def incident(self, marker=None, author=BOT):
        return {"number": 42, "user": {"login": author}, "body": (marker or self.marker) + "\nBody"}

    def test_failure_opens_issue(self):
        call = Mock(side_effect=[[[]], {"html_url": "issue"}])
        self.update(call, False)
        self.assertEqual(call.call_args.args, ("", "POST"))
        self.assertTrue(call.call_args.kwargs["fields"]["body"].startswith(self.marker))

    def test_repeated_failure_does_not_spam(self):
        call = Mock(return_value=[[], [self.incident()]])
        self.update(call, False)
        self.assertEqual(call.call_count, 1)

    def test_recovery_comments_and_closes_issue(self):
        call = Mock(side_effect=[[[self.incident()]], {"html_url": "comment"}, {}])
        self.update(call, True)
        self.assertEqual(call.call_args_list[1].args, ("/42/comments", "POST"))
        self.assertEqual(call.call_args_list[2].kwargs["fields"]["state"], "closed")

    def test_healthy_ignores_drill_and_user_issues(self):
        call = Mock(return_value=[[self.incident("<!-- benkai-uptime-test-1 -->"), self.incident(author="human")]])
        self.update(call, True)
        self.assertEqual(call.call_count, 1)