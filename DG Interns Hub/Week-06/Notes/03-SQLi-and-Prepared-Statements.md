# SQL Injection

## What it is

SQL injection occurs when an application builds a database query using untrusted input in a way that changes the intended query structure. Possible impact includes unauthorised data reading or modification, authentication bypass, and in some configurations broader database compromise.

## Common forms

| Type | How it works | Typical observable signal |
|---|---|---|
| In-band / error-based | The application returns database errors or query results in the same response channel | Error text or unexpected returned rows |
| In-band / UNION-based | An injected query combines attacker-selected rows with the application's result set | Additional columns or rows appear in the response |
| Blind / boolean-based | The application does not show query results directly; true/false conditions cause distinguishable responses | Different content, status, or response length |
| Blind / time-based | A conditional database delay changes response timing | Repeatable delay under controlled conditions |

## Safe training examples

In a deliberately vulnerable local lab, a single quote can be used as a basic input probe to see whether the application responds with a database error. Boolean conditions such as a true condition versus a false condition can help identify blind behaviour. Use only the lab's documented training inputs and never send these tests to public applications without written permission.

## Prevention

1. Use parameterised queries / prepared statements so data remains data and cannot change query structure.
2. Avoid building SQL by concatenating user input.
3. Apply least-privilege database accounts.
4. Validate input for business rules; validation is additional protection, not a replacement for parameterisation.
5. Use safe error handling and avoid returning database details to users.
6. Keep database drivers and frameworks patched.

## Prepared statement example (Python)

```python
cursor.execute(
    "SELECT id, email FROM users WHERE username = %s",
    (username,)
)
```

The placeholder syntax depends on the database driver. Do not interpolate the value into the SQL string.
