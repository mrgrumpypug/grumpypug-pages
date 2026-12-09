# An NTK mobile bridge for interrupted sessions

A proof-of-concept design queues small work requests on a phone and hands them to a local desktop worker. It describes a reconnect test for duplicate requests and stale acknowledgements.

## Proposed check

Assign a stable identifier before sending a request. Disconnect after delivery and before the acknowledgement. Reconnect and verify that the desktop worker returns the original job state when the phone resends the identifier.
