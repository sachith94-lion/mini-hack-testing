---

### 2. `commit-guidelines.md`

```markdown
# Commit Message Guidelines

We follow the **Conventional Commits** specification. This makes the project history readable and allows for automated changelog generation.

## 1. Format
The commit message should be structured as follows:
`<type>: <description>`

## 2. Types
- **feat**: A new feature (e.g., `feat: add category pie chart`)
- **fix**: A bug fix (e.g., `fix: resolve negative balance calculation`)
- **docs**: Documentation only changes (e.g., `docs: add branching guide`)
- **style**: Changes that do not affect the meaning of the code (white-space, formatting, missing semi-colons, etc)
- **refactor**: A code change that neither fixes a bug nor adds a feature
- **perf**: A code change that improves performance
- **test**: Adding missing tests or correcting existing tests
- **chore**: Changes to the build process or auxiliary tools and libraries

## 3. Rules for Good Commits
1. **Imperative Mood:** Use "add" instead of "added" or "adds".
   - ✅ `feat: add firebase auth service`
   - ❌ `feat: added firebase auth service`
2. **Keep it Short:** The subject line should be 50 characters or less.
3. **Lowercase:** Start the description with a lowercase letter.
4. **No Period:** Do not end the subject line with a period.

## 4. Examples
- `feat: implement angular signals for transaction state`
- `fix: correct mobile layout overflow on dashboard`
- `chore: update firebase-tools to latest version`
- `style: linting fixes for transaction component`