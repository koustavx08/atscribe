# 🤝 Contributing to ATScribe

Thank you for your interest in contributing to ATScribe! This document provides guidelines and information for contributors.

## 🚀 Quick Start

Fork the repository, create a branch from `main`, and follow the setup steps in the [README](README.md#getting-started). Open your pull request against `main`.

## 🔧 Development Workflow

### Branch Strategy
- `main` - Production branch
- `feat/*`, `fix/*`, `chore/*` - Work branches

### Commit Convention
We use [Conventional Commits](https://www.conventionalcommits.org/):

```
type(scope): description

feat(auth): add Google OAuth integration
fix(ui): resolve button alignment issue
docs(readme): update installation instructions
chore(deps): upgrade React to v19
```

**Types:**
- `feat` - New features
- `fix` - Bug fixes
- `docs` - Documentation changes
- `style` - Code style changes (formatting, etc.)
- `refactor` - Code refactoring
- `test` - Adding or updating tests
- `chore` - Maintenance tasks

## 🧪 Checks

```bash
pnpm lint
pnpm typecheck
pnpm test
```

The build fails on lint or type errors.

## 🔒 Security Guidelines

- **Never commit sensitive data** (API keys, passwords)
- **Validate all user inputs**
- **Use parameterized queries** for database operations
- **Implement proper error handling**
- **Follow OWASP security principles**

## 📖 Documentation

### Required Documentation
- **JSDoc comments** for functions and components
- **README updates** for new features
- **API documentation** for new endpoints
- **Migration guides** for breaking changes

### Documentation Style
- Clear and concise language
- Code examples where applicable
- Step-by-step instructions
- Screenshots for UI changes

## 🐛 Bug Reports

When reporting bugs, please include:
- **Clear description** of the issue
- **Steps to reproduce**
- **Expected vs actual behavior**
- **Environment details** (OS, browser, Node version)
- **Screenshots** if applicable

## 💡 Feature Requests

For new features, please provide:
- **Clear use case** and problem statement
- **Proposed solution** with examples
- **Alternative approaches** considered
- **Impact assessment** on existing functionality

## 🔄 Pull Request Process

### Before Submitting
- [ ] Code follows style guidelines
- [ ] All tests pass
- [ ] Documentation is updated
- [ ] Commit messages follow convention
- [ ] Branch is up to date with main

### PR Template
```markdown
## Description
Brief description of changes

## Type of Change
- [ ] Bug fix
- [ ] New feature
- [ ] Breaking change
- [ ] Documentation update

## Testing
- [ ] E2E tests added/updated
- [ ] Manual testing completed

## Checklist
- [ ] Code follows style guidelines
- [ ] Self-review completed
- [ ] Documentation updated
- [ ] No breaking changes (or documented)
```

### Review Process
1. **Automated checks** must pass
2. **Code review** by maintainers
3. **Manual testing** if required
4. **Approval** from at least one maintainer

## 🏷️ Issue Labels

- `bug` - Something isn't working
- `enhancement` - New feature or request
- `documentation` - Improvements to docs
- `good first issue` - Good for newcomers
- `help wanted` - Extra attention needed
- `priority:high` - High priority
- `status:in-progress` - Currently being worked on

## 🎖️ Recognition

Contributors will be:
- **Listed in contributors** section
- **Mentioned in release notes** for significant contributions
- **Invited as collaborators** for consistent high-quality contributions

## 📞 Getting Help

- **GitHub Discussions** - For questions and ideas
- **GitHub Issues** - For bugs and feature requests

---

Thank you for contributing to ATScribe! 🙏
