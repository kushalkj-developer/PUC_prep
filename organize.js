const fs = require('fs');
const path = require('path');

const srcDir = path.resolve('temp_pucprep');
const targetSrc = path.resolve('src');

const uiComponents = [
  'accordion.tsx', 'alert-dialog.tsx', 'alert.tsx', 'aspect-ratio.tsx', 'avatar.tsx',
  'badge.tsx', 'breadcrumb.tsx', 'button.tsx', 'calendar.tsx', 'card.tsx',
  'carousel.tsx', 'chart.tsx', 'checkbox.tsx', 'collapsible.tsx', 'command.tsx',
  'context-menu.tsx', 'dialog.tsx', 'drawer.tsx', 'dropdown-menu.tsx', 'form.tsx',
  'hover-card.tsx', 'input-otp.tsx', 'input.tsx', 'label.tsx', 'menubar.tsx',
  'navigation-menu.tsx', 'pagination.tsx', 'popover.tsx', 'progress.tsx',
  'radio-group.tsx', 'resizable.tsx', 'scroll-area.tsx', 'select.tsx',
  'separator.tsx', 'sheet.tsx', 'sidebar.tsx', 'skeleton.tsx', 'slider.tsx',
  'sonner.tsx', 'switch.tsx', 'table.tsx', 'tabs.tsx', 'textarea.tsx',
  'toast.tsx', 'toaster.tsx', 'toggle-group.tsx', 'toggle.tsx', 'tooltip.tsx'
];

const hooks = ['use-mobile.ts', 'use-toast.ts'];
const lib = ['utils.ts'];

const kseebFiles = [
  'AboutView.tsx', 'AppShell.tsx', 'Background.tsx', 'BranchView.tsx',
  'CommandPalette.tsx', 'Footer.tsx', 'HomeView.tsx', 'SideDock.tsx',
  'StatsView.tsx', 'SubjectView.tsx', 'TimerView.tsx', 'data.ts',
  'db.ts', 'stats.ts', 'subjectIcons.ts', 'useHashRouter.ts', 'shared.tsx',
  'page.tsx', 'layout.tsx', 'route.ts'
];

function ensureDir(dir) {
  if (!fs.existsSync(dir)) {
    fs.mkdirSync(dir, { recursive: true });
  }
}

ensureDir(path.join(targetSrc, 'components', 'ui'));
ensureDir(path.join(targetSrc, 'components', 'kseeb'));
ensureDir(path.join(targetSrc, 'hooks'));
ensureDir(path.join(targetSrc, 'lib'));

for (const file of uiComponents) {
  const srcPath = path.join(srcDir, file);
  const destPath = path.join(targetSrc, 'components', 'ui', file);
  if (fs.existsSync(srcPath)) {
    fs.copyFileSync(srcPath, destPath);
    console.log(`Copied UI: ${file}`);
  }
}

for (const file of hooks) {
  const srcPath = path.join(srcDir, file);
  const destPath = path.join(targetSrc, 'hooks', file);
  if (fs.existsSync(srcPath)) {
    fs.copyFileSync(srcPath, destPath);
    console.log(`Copied Hook: ${file}`);
  }
}

for (const file of lib) {
  const srcPath = path.join(srcDir, file);
  const destPath = path.join(targetSrc, 'lib', file);
  if (fs.existsSync(srcPath)) {
    fs.copyFileSync(srcPath, destPath);
    console.log(`Copied Lib: ${file}`);
  }
}

for (const file of kseebFiles) {
  const srcPath = path.join(srcDir, file);
  const destPath = path.join(targetSrc, 'components', 'kseeb', file);
  if (fs.existsSync(srcPath)) {
    fs.copyFileSync(srcPath, destPath);
    console.log(`Copied KSEEB: ${file}`);
  }
}

console.log('File organization complete!');
