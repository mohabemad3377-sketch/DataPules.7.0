# 🤝 Contributing to DataPulse 7.0

**Thank you for your interest in contributing to DataPulse 7.0!**

This document provides guidelines and instructions for contributing to the project.

---

## Table of Contents

1. [Code of Conduct](#code-of-conduct)
2. [Getting Started](#getting-started)
3. [Development Setup](#development-setup)
4. [Making Changes](#making-changes)
5. [Commit Guidelines](#commit-guidelines)
6. [Pull Request Process](#pull-request-process)
7. [Coding Standards](#coding-standards)
8. [Testing](#testing)
9. [Documentation](#documentation)
10. [Reporting Issues](#reporting-issues)

---

## 📋 Code of Conduct

### Our Pledge

We are committed to providing a welcoming and inspiring community for all.

### Our Standards

**Positive behavior includes:**
- Using welcoming and inclusive language
- Being respectful of differing opinions
- Accepting constructive criticism gracefully
- Focusing on what is best for the community
- Showing empathy towards other community members

**Unacceptable behavior includes:**
- Harassment or discrimination
- Insulting or derogatory comments
- Private attacks
- Publishing others' private information
- Other conduct deemed inappropriate

### Enforcement

Violations of the Code of Conduct may result in:
- Warning
- Temporary ban
- Permanent ban from the project

**Report violations to:** mohab.emad3377@gmail.com

---

## 🚀 Getting Started

### Prerequisites

- **Git:** 2.30+
- **Node.js:** 18.0+
- **npm/pnpm:** Latest version
- **Python:** 3.11+
- **Docker:** 24.0+ (optional)

### Fork & Clone

```bash
# 1. Fork the repository on GitHub
# Go to https://github.com/mohabemad3377-sketch/DataPulse-7.0
# Click "Fork" button

# 2. Clone your fork
git clone https://github.com/YOUR_USERNAME/DataPulse-7.0.git
cd DataPulse-7.0

# 3. Add upstream remote
git remote add upstream https://github.com/mohabemad3377-sketch/DataPulse-7.0.git

# 4. Verify remotes
git remote -v
```

---

## 💻 Development Setup

### 1. Install Dependencies

```bash
# Install Node.js dependencies
npm install
# or
pnpm install

# Install Python dependencies
pip install -r requirements.txt
```

### 2. Environment Setup

```bash
# Copy environment template
cp .env.example .env

# Edit with your settings
nano .env
```

### 3. Database Setup

```bash
# Run migrations
npm run db:migrate

# Seed test data (optional)
npm run db:seed
```

### 4. Start Development Server

```bash
# Start all services
npm run dev

# Or start individual services:
npm run dev:client  # Frontend
npm run dev:server  # Backend
```

### 5. Verify Setup

```bash
# Run tests
npm run test

# Run linter
npm run lint

# Check types
npm run type-check
```

---

## 📝 Making Changes

### Create Feature Branch

```bash
# Update develop branch
git checkout develop
git pull upstream develop

# Create feature branch
git checkout -b feature/your-feature-name

# Or for bug fixes
git checkout -b bugfix/your-bug-name

# Or for documentation
git checkout -b docs/your-doc-name
```

### Branch Naming Convention

```
feature/     - New features
bugfix/      - Bug fixes
docs/        - Documentation
refactor/    - Code refactoring
test/        - Adding tests
chore/       - Maintenance tasks
perf/        - Performance improvements
security/    - Security fixes
```

### Make Your Changes

```bash
# Edit files
# Test your changes
npm run test

# Lint your code
npm run lint

# Format code
npm run format
```

---

## 📌 Commit Guidelines

### Commit Message Format

```
<type>(<scope>): <subject>

<body>

<footer>
```

### Type

- **feat:** A new feature
- **fix:** A bug fix
- **docs:** Documentation only
- **style:** Changes that don't affect code meaning
- **refactor:** Code change that neither fixes a bug nor adds a feature
- **perf:** Code change that improves performance
- **test:** Adding or updating tests
- **chore:** Changes to build process or dependencies

### Scope

- **client:** Frontend changes
- **server:** Backend changes
- **db:** Database changes
- **auth:** Authentication changes
- **api:** API changes
- **docs:** Documentation

### Subject

- Use imperative mood ("add" not "added")
- Don't capitalize first letter
- No period at the end
- Maximum 50 characters

### Body

- Explain what and why, not how
- Wrap at 72 characters
- Separate from subject with blank line

### Footer

```
Closes #123
Fixes #456
Related to #789
```

### Examples

```bash
# Good commit messages
git commit -m "feat(client): add agent management dashboard

- Implement CRUD operations for agents
- Add real-time status monitoring
- Update database schema with new fields

Closes #123"

git commit -m "fix(server): resolve authentication token expiry

The JWT token was not being refreshed properly,
causing users to be logged out unexpectedly.

Fixes #456"

git commit -m "docs: update API documentation

Add missing endpoint descriptions and examples
for the agents API."
```

---

## 🔄 Pull Request Process

### Before Creating PR

1. **Update your branch**
   ```bash
   git fetch upstream
   git rebase upstream/develop
   ```

2. **Run tests**
   ```bash
   npm run test
   npm run lint
   npm run type-check
   ```

3. **Push to your fork**
   ```bash
   git push origin feature/your-feature-name
   ```

### Create Pull Request

1. Go to https://github.com/mohabemad3377-sketch/DataPulse-7.0
2. Click "New Pull Request"
3. Select your branch
4. Fill in the PR template:

```markdown
## Description
Brief description of changes

## Type of Change
- [ ] Bug fix
- [ ] New feature
- [ ] Breaking change
- [ ] Documentation update

## Related Issues
Closes #123

## Testing
- [ ] Unit tests added
- [ ] Integration tests added
- [ ] Manual testing completed

## Checklist
- [ ] Code follows style guidelines
- [ ] Documentation updated
- [ ] No new warnings generated
- [ ] Tests pass locally
- [ ] Commits follow guidelines
```

### PR Review Process

1. **Automated checks**
   - CI/CD pipeline runs
   - Linter checks
   - Test coverage

2. **Code review**
   - At least 1 maintainer review
   - Address feedback
   - Request re-review

3. **Approval & Merge**
   - All checks pass
   - Approved by maintainer
   - Merge to develop

---

## 🎨 Coding Standards

### JavaScript/TypeScript

```typescript
// Use const by default
const value = 'example';

// Use arrow functions
const handleClick = () => {
  // code
};

// Use async/await
const fetchData = async () => {
  try {
    const response = await fetch('/api/data');
    return await response.json();
  } catch (error) {
    console.error('Error:', error);
  }
};

// Use destructuring
const { name, email } = user;

// Use template literals
const message = `Hello, ${name}!`;

// Use optional chaining
const value = user?.profile?.name;

// Use nullish coalescing
const count = items?.length ?? 0;
```

### React Components

```typescript
// Use functional components
const MyComponent: React.FC<Props> = ({ prop1, prop2 }) => {
  const [state, setState] = React.useState('');

  const handleChange = (value: string) => {
    setState(value);
  };

  return (
    <div className="component">
      <h1>{prop1}</h1>
      <p>{prop2}</p>
    </div>
  );
};

export default MyComponent;
```

### Python

```python
# Follow PEP 8
def function_name(param1: str, param2: int) -> str:
    """
    Brief description.
    
    Args:
        param1: Description
        param2: Description
    
    Returns:
        Description
    """
    result = param1 * param2
    return result

# Use type hints
def process_data(data: list[dict]) -> dict:
    pass

# Use docstrings
class MyClass:
    """Brief description of class."""
    
    def method(self) -> None:
        """Brief description of method."""
        pass
```

### CSS/Tailwind

```css
/* Use Tailwind classes */
<div className="flex items-center justify-between p-4 bg-white rounded-lg shadow">
  <h1 className="text-2xl font-bold text-gray-900">Title</h1>
  <button className="px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700">
    Click me
  </button>
</div>

/* Avoid inline styles */
/* ❌ Bad */
<div style={{ color: 'red', fontSize: '16px' }}>

/* ✅ Good */
<div className="text-red-600 text-base">
```

---

## 🧪 Testing

### Unit Tests

```typescript
import { describe, it, expect } from 'vitest';
import { myFunction } from './myFunction';

describe('myFunction', () => {
  it('should return correct value', () => {
    const result = myFunction('input');
    expect(result).toBe('expected');
  });

  it('should handle errors', () => {
    expect(() => myFunction(null)).toThrow();
  });
});
```

### Running Tests

```bash
# Run all tests
npm run test

# Run tests in watch mode
npm run test:watch

# Run tests with coverage
npm run test:coverage

# Run specific test file
npm run test -- myFunction.test.ts
```

### Test Coverage

- **Target:** 80%+ coverage
- **Critical paths:** 100% coverage
- **Run:** `npm run test:coverage`

---

## 📚 Documentation

### Update Documentation

1. **Code comments**
   ```typescript
   /**
    * Brief description
    * 
    * @param param1 - Description
    * @returns Description
    */
   function myFunction(param1: string): string {
     // code
   }
   ```

2. **README updates**
   - Update if adding new features
   - Add usage examples
   - Update architecture if changed

3. **API documentation**
   - Document new endpoints
   - Include request/response examples
   - Add error codes

4. **CHANGELOG**
   ```markdown
   ## [7.1.0] - 2024-12-15
   
   ### Added
   - New feature X
   
   ### Fixed
   - Fixed bug Y
   ```

---

## 🐛 Reporting Issues

### Bug Report Template

```markdown
## Description
Clear description of the bug

## Steps to Reproduce
1. Step 1
2. Step 2
3. Step 3

## Expected Behavior
What should happen

## Actual Behavior
What actually happens

## Environment
- OS: Ubuntu 22.04
- Node.js: 20.0.0
- Browser: Chrome 120

## Screenshots
[If applicable]

## Additional Context
[Any other relevant information]
```

### Feature Request Template

```markdown
## Description
Clear description of the feature

## Use Case
Why this feature is needed

## Proposed Solution
How you envision this feature working

## Alternatives
Other approaches considered

## Additional Context
[Any other relevant information]
```

---

## ✅ Checklist Before Submitting PR

- [ ] Code follows style guidelines
- [ ] Tests added/updated
- [ ] Documentation updated
- [ ] No new warnings generated
- [ ] Tests pass locally
- [ ] Commits follow guidelines
- [ ] No merge conflicts
- [ ] Branch is up to date with upstream

---

## 🎓 Learning Resources

- [Git Documentation](https://git-scm.com/doc)
- [GitHub Guides](https://guides.github.com)
- [TypeScript Handbook](https://www.typescriptlang.org/docs/)
- [React Documentation](https://react.dev)
- [Node.js Documentation](https://nodejs.org/docs/)

---

## 🏆 Recognition

Contributors will be recognized in:
- CONTRIBUTORS.md file
- GitHub contributors page
- Release notes
- Project website

---

## 📞 Questions?

- **Email:** mohab.emad3377@gmail.com
- **WhatsApp:** +20 106 152 5548
- **GitHub Issues:** https://github.com/mohabemad3377-sketch/DataPulse-7.0/issues
- **Discussions:** https://github.com/mohabemad3377-sketch/DataPulse-7.0/discussions

---

**Thank you for contributing to DataPulse 7.0! 🚀**

**Made with ❤️ by [Mohab Emad Ibrhaim Hassan](https://github.com/mohabemad3377-sketch)**

**Last Updated:** December 2024 | **Version:** 7.0.0
