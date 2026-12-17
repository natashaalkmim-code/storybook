import { BrowserRouter, Route, Routes } from 'react-router-dom';
import StorybookScene from './components/StorybookScene';

export default function App() {
  return (
    <BrowserRouter basename={window.location.pathname.startsWith('/storybook-studio') ? '/storybook-studio' : undefined}>
      <Routes>
        <Route path="/" element={<StorybookScene />} />
        <Route path="/:sectionId" element={<StorybookScene />} />
      </Routes>
    </BrowserRouter>
  );
}
