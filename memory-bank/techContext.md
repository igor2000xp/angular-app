# Technical Context

## Technology Stack

### Core Framework
- **Angular**: 21.0.0-next.7
  - Features: Standalone components, Signals, Modern DI
  - Release: Beta/Next version (cutting edge)
  - Documentation: https://angular.dev

### Language
- **TypeScript**: 5.9.2
  - Configuration: Strict mode enabled
  - Target: ES2022
  - Module: ESNext

### Reactive Programming
- **RxJS**: 7.8.0
  - Used for: Async operations, event handling, data streams
  - Patterns: Observables, Operators, Subjects

### Testing
- **Jasmine**: 5.9.0 (Test framework)
- **Karma**: 6.4.0 (Test runner)
- **Karma Chrome Launcher**: 3.2.0
- **Karma Coverage**: 2.2.0
- **@types/jasmine**: 5.1.0

### Build Tools
- **Angular CLI**: 21.0.0-next.7
- **Angular Build System**: @angular/build 21.0.0-next.7
- **Angular Compiler**: @angular/compiler-cli 21.0.0-next.7

### Package Manager
- **npm**: Default package manager
- **Note**: AGENTS.md mentions pnpm, but project uses npm

## Development Environment

### Prerequisites
- **Node.js**: 18.x or higher recommended
- **npm**: 9.x or higher
- **Angular CLI**: 21.0.0-next.7 (installed locally)

### IDE Recommendations
- **VS Code**: With Angular Language Service extension
- **WebStorm/IntelliJ**: Native Angular support
- **MCP Server Integration**: For AI Tutor features

### Platform Support
- **Development**: macOS (darwin 24.6.0)
- **Shell**: zsh
- **Path Separator**: Forward slash (/)

## Project Configuration

### TypeScript Configuration

#### Main Config (`tsconfig.json`)
- Target: ES2022
- Module: ESNext
- Strict mode: Enabled
- Compiler options optimized for Angular

#### App Config (`tsconfig.app.json`)
- Extends main config
- Files: Includes application source files
- Paths: Module resolution paths

#### Test Config (`tsconfig.spec.json`)
- Extends main config
- Includes test files and Jasmine types

### Angular Configuration (`angular.json`)
- Project type: Application
- Build system: @angular/build
- Output path: dist/
- Assets: public/ folder
- Styles: src/styles.css
- Scripts: None configured

### Prettier Configuration
```json
{
  "printWidth": 100,
  "singleQuote": true,
  "overrides": [
    {
      "files": "*.html",
      "options": {
        "parser": "angular"
      }
    }
  ]
}
```

## Development Workflow

### Available Scripts
```bash
# Development server
npm start        # or: ng serve
# Runs on http://localhost:4200/

# Build for production
npm run build    # or: ng build

# Watch mode (development)
npm run watch    # or: ng build --watch --configuration development

# Run tests
npm test         # or: ng test
```

### Angular CLI Commands
```bash
# Generate component
ng generate component component-name

# Generate service
ng generate service service-name

# Generate module
ng generate module module-name

# Get help
ng generate --help
```

## Technical Constraints

### Angular Version
- **Current**: 21.0.0-next.7 (Beta/Next)
- **Constraint**: Using pre-release version
- **Implication**: May have breaking changes before stable release
- **Recommendation**: Monitor Angular release notes

### Browser Support
- Modern browsers (ES2022 support required)
- Chrome, Firefox, Safari, Edge (latest versions)

### Performance Budgets
- Initial bundle: TBD
- Maximum bundle: TBD
- CSS: TBD

## Dependencies Analysis

### Core Dependencies
```json
{
  "@angular/common": "21.0.0-next.7",
  "@angular/compiler": "21.0.0-next.7",
  "@angular/core": "21.0.0-next.7",
  "@angular/forms": "21.0.0-next.7",
  "@angular/platform-browser": "21.0.0-next.7",
  "@angular/router": "21.0.0-next.7",
  "rxjs": "~7.8.0",
  "tslib": "^2.3.0",
  "zone.js": "~0.15.0"
}
```

### Development Dependencies
```json
{
  "@angular/build": "21.0.0-next.7",
  "@angular/cli": "21.0.0-next.7",
  "@angular/compiler-cli": "21.0.0-next.7",
  "@types/jasmine": "~5.1.0",
  "jasmine-core": "~5.9.0",
  "karma": "~6.4.0",
  "karma-chrome-launcher": "~3.2.0",
  "karma-coverage": "~2.2.0",
  "karma-jasmine": "~5.1.0",
  "karma-jasmine-html-reporter": "~2.1.0",
  "typescript": "~5.9.2"
}
```

### Notable Absences
- **No UI Library**: No Material, Bootstrap, or Tailwind (despite AGENTS.md mention)
- **No State Management**: No NgRx, Akita, or similar
- **No HTTP Client**: Not yet imported (though available in @angular/common)
- **No Form Library**: Forms module available but not yet used

## AI Tutor Integration

### MCP Server Support
- **Available**: Angular CLI 20.2+ supports MCP
- **Commands**: 
  - `ng generate ai-config`: Generate AI configuration
  - `ng mcp`: Launch MCP server
- **Integration**: VS Code, JetBrains IDEs
- **Purpose**: AI-assisted Angular development

### AI Tutor Features
- Context-aware code suggestions
- Interactive learning exercises
- Best practices guidance
- Real-time code validation

## Technical Debt

### Current Issues
1. **AGENTS.md Inaccuracy**: 
   - States Angular 17 (actual: Angular 21)
   - Mentions Tailwind CSS (not installed)
   - Mentions pnpm (project uses npm)
   - Mentions Jest (project uses Jasmine/Karma)

2. **Missing Documentation**:
   - No architecture.md referenced in AGENTS.md
   - No theme.ts for dark mode mentioned in AGENTS.md

### Recommendations
1. Update or remove AGENTS.md
2. Add comprehensive development documentation
3. Establish coding standards document
4. Create architecture decision records (ADRs)

## Development Best Practices

### Code Organization
- Feature-based folder structure
- Co-located component files
- Clear naming conventions

### Type Safety
- No `any` types
- Explicit return types
- Interface definitions
- Type guards over assertions

### Testing
- Test-driven development encouraged
- Unit tests for all components
- Integration tests for workflows
- E2E tests for critical paths

### Version Control
- Semantic versioning
- Clear commit messages
- Feature branches
- Pull request reviews

## Future Technical Considerations

### Potential Additions
- HTTP client setup for API calls
- State management library (NgRx/Signals)
- UI component library
- Form validation library
- Authentication/Authorization

### Scalability Preparations
- Service-based architecture
- Lazy loading implementation
- Code splitting strategy
- Performance monitoring
