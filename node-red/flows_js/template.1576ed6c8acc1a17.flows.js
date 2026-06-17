const Node = {
  "id": "1576ed6c8acc1a17",
  "type": "template",
  "z": "7d7cd8fb8a9dbe4e",
  "name": "Forespørgsel ↓\\n Antal bestillinger \\n som er bestilt",
  "field": "sql",
  "fieldType": "msg",
  "format": "sql",
  "syntax": "mustache",
  "template": "",
  "output": "str",
  "x": 620,
  "y": 860,
  "wires": [
    [
      "d37cf19914265a27"
    ]
  ]
}

Node.template = `
SELECT
    attestType,
    attestSubType,
    COUNT(*) as count
FROM
    bestillinger
WHERE
    erAttestModtaget = 1

GROUP BY
    attestType, attestSubType
`

module.exports = Node;