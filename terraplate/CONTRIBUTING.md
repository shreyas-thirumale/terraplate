# Contributing to TerraPlate

Thank you for considering contributing to TerraPlate! 🎉

## How to Contribute

### Reporting Bugs

1. Check if the bug has already been reported in Issues
2. If not, create a new issue with:
   - Clear title and description
   - Steps to reproduce
   - Expected vs actual behavior
   - Screenshots if applicable
   - Your environment (OS, Node version, browser)

### Suggesting Features

1. Check [FEATURES.md](FEATURES.md) to see if it's already planned
2. Open an issue with the "feature request" label
3. Describe the feature and why it would be useful
4. Include mockups or examples if possible

### Code Contributions

#### Getting Started

1. Fork the repository
2. Clone your fork:
   ```bash
   git clone https://github.com/YOUR_USERNAME/terraplate.git
   cd terraplate
   ```

3. Create a branch:
   ```bash
   git checkout -b feature/your-feature-name
   ```

4. Install dependencies:
   ```bash
   cd server && npm install
   cd ../client && npm install
   ```

#### Making Changes

1. Make your changes
2. Test thoroughly:
   - Run the app locally
   - Test all affected features
   - Check for console errors
   - Test on different screen sizes

3. Follow the code style:
   - Use TypeScript for frontend
   - Use meaningful variable names
   - Add comments for complex logic
   - Keep functions small and focused

4. Commit your changes:
   ```bash
   git add .
   git commit -m "feat: add amazing feature"
   ```

#### Commit Message Guidelines

Use conventional commits:
- `feat:` - New feature
- `fix:` - Bug fix
- `docs:` - Documentation changes
- `style:` - Code style changes (formatting, etc.)
- `refactor:` - Code refactoring
- `test:` - Adding tests
- `chore:` - Maintenance tasks

Examples:
```
feat: add dark mode support
fix: resolve menu loading issue
docs: update installation guide
```

#### Submitting a Pull Request

1. Push to your fork:
   ```bash
   git push origin feature/your-feature-name
   ```

2. Open a Pull Request on GitHub

3. Fill out the PR template:
   - Description of changes
   - Related issues
   - Screenshots (if UI changes)
   - Testing done

4. Wait for review and address feedback

## Development Guidelines

### Code Style

#### TypeScript/JavaScript
- Use TypeScript for new frontend code
- Use `const` and `let`, avoid `var`
- Use arrow functions where appropriate
- Prefer async/await over promises
- Add type annotations

#### React
- Use functional components
- Use hooks (useState, useEffect, etc.)
- Keep components small and reusable
- Extract complex logic to custom hooks

#### CSS
- Use Tailwind CSS classes
- Keep custom CSS minimal
- Use responsive design classes
- Follow mobile-first approach

### File Structure

```
client/src/
├── app/              # Next.js pages
├── components/       # React components
├── services/         # API services
└── types.ts          # TypeScript types

server/
├── services/         # Business logic
└── index.js          # Server entry
```

### Testing

Before submitting:
- [ ] Test locally on both frontend and backend
- [ ] Check browser console for errors
- [ ] Test on mobile viewport
- [ ] Verify all features still work
- [ ] Check for TypeScript errors

### Documentation

Update documentation if you:
- Add new features
- Change existing behavior
- Add new dependencies
- Modify API endpoints

## Areas That Need Help

### High Priority
- [ ] Add unit tests
- [ ] Implement database integration
- [ ] Add user authentication
- [ ] Improve scraper reliability
- [ ] Add error boundaries

### Medium Priority
- [ ] Dark mode
- [ ] Multiple dining halls
- [ ] Dietary filters
- [ ] Export functionality
- [ ] Mobile app

### Good First Issues
- [ ] Add loading skeletons
- [ ] Improve error messages
- [ ] Add keyboard shortcuts
- [ ] Improve accessibility
- [ ] Add more documentation

## Questions?

- Open a discussion on GitHub
- Check existing issues and PRs
- Read the documentation

## Code of Conduct

- Be respectful and inclusive
- Provide constructive feedback
- Help others learn and grow
- Focus on what's best for the project

## Recognition

Contributors will be:
- Listed in the README
- Mentioned in release notes
- Credited in the app (future feature)

Thank you for contributing! 🙏
