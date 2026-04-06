def to_json(issues):
    return {
        "version": "1.0",
        "issues": [
            {
                "type": i.type,
                "message": i.message,
                "severity": i.severity,
                "file": i.file,
                "range": {
                    "start": {
                        "line": (i.line - 1) if i.line else 0,
                        "character": i.column or 0,
                    },
                    "end": {
                        "line": (i.line - 1) if i.line else 0,
                        "character": i.end_column or (i.column or 1),
                    },
                },
            }
            for i in issues
        ],
    }