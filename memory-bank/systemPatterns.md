# System Patterns

## Architecture Overview

### Application Architecture
- **Pattern**: Single Page Application (SPA)
- **Structure**: Feature-based routing with standalone components
- **State Management**: Component-level state (no global state library yet)
- **Data Flow**: Unidirectional data flow with RxJS

### Component Architecture
- **Type**: Standalone Components (Angular 14+)
- **Pattern**: Smart/Presentational component separation
- **Naming**: PascalCase for class names, kebab-case for selectors
- **Location**: `/src/app/[feature-name]/`

## Project Structure

```
src/
├── app/
│   ├── about/              # About page feature
│   │   ├── about.ts        # Component logic
│   │   ├── about.html      # Component template
│   │   ├── about.css       # Component styles
│   │   └── about.spec.ts   # Component tests
│   ├── home/               # Home page feature
│   │   ├── home.ts
│   │   ├── home.html
│   │   ├── home.css
│   │   └── home.spec.ts
│   ├── learning-basics/    # Learning module
│   │   ├── learning-basics.ts
│   │   ├── learning-basics.html
│   │   ├── learning-basics.css
│   │   └── learning-basics.spec.ts
│   ├── app.ts              # Root component
│   ├── app.html            # Root template
│   ├── app.css             # Root styles
│   ├── app.config.ts       # Application configuration
│   ├── app.routes.ts       # Route definitions
│   └── app.spec.ts         # Root component tests
├── index.html              # Application entry point
├── main.ts                 # Bootstrap file
└── styles.css              # Global styles
```

## Design Patterns

### Component Pattern
- **Standalone Components**: All components are standalone (no NgModules)
- **File Organization**: Co-located files (component, template, styles, tests)
- **Naming Convention**: Component class matches feature name

### Routing Pattern
- **Type**: Lazy-loaded routes (where applicable)
- **Configuration**: Centralized in `app.routes.ts`
- **Guards**: To be implemented as needed

### Dependency Injection
- **Pattern**: Constructor injection
- **Scope**: Component-level providers when needed
- **Services**: To be implemented as features grow

## Key Technical Decisions

### 1. Standalone Components
**Decision**: Use standalone components exclusively
**Rationale**:
- Modern Angular approach (Angular 14+)
- Reduced boilerplate
- Simpler dependency management
- Better tree-shaking

### 2. TypeScript Strict Mode
**Decision**: Enable strict TypeScript compilation
**Rationale**:
- Better type safety
- Catch errors at compile time
- Improved code quality
- Better IDE support

### 3. RxJS for Reactive Programming
**Decision**: Use RxJS for async operations
**Rationale**:
- Native Angular integration
- Powerful operators for data transformation
- Composable async logic
- Industry standard for Angular

### 4. File-per-Component Structure
**Decision**: Separate files for TS, HTML, CSS
**Rationale**:
- Better code organization
- Easier to maintain
- Better IDE support
- Team collaboration friendly

## Component Relationships

```
AppComponent (Root)
├── RouterOutlet
│   ├── HomeComponent
│   ├── AboutComponent
│   └── LearningBasicsComponent
```

## Data Flow Patterns

### Current Pattern
- Component-level state management
- Event-driven communication
- RxJS streams for async data

### Future Patterns (When Needed)
- Signals for reactive state (Angular 16+)
- Service-based state management
- NgRx or similar state library

## Testing Patterns

### Unit Testing
- **Framework**: Jasmine + Karma
- **Coverage**: All components have `.spec.ts` files
- **Pattern**: AAA (Arrange, Act, Assert)

### Test Organization
- Co-located with components
- One spec file per component
- Test file naming: `[component-name].spec.ts`

## Code Quality Standards

### TypeScript
- Strict mode enabled
- No `any` types
- Explicit return types
- Interface definitions for complex objects

### Angular
- Standalone components only
- OnPush change detection where applicable
- Unsubscribe from observables
- Use async pipe in templates

### CSS
- Component-scoped styles
- BEM naming convention (if needed)
- No global style leakage

## Performance Considerations

### Current Optimizations
- Lazy loading preparation
- OnPush change detection ready
- Bundle size monitoring

### Future Optimizations
- Code splitting
- Virtual scrolling (if needed)
- Service worker integration
- Image optimization

## Security Patterns

### Current Security
- Angular's built-in XSS protection
- TypeScript type safety
- No direct DOM manipulation

### Future Security
- Content Security Policy (CSP)
- Authentication/Authorization (if needed)
- Input validation and sanitization

