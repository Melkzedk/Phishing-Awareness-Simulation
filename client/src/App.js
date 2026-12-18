function App() {
  return (
    <div className="container mt-5">
      <div className="card shadow-sm p-4">
        <h2>Phishing Awareness Platform</h2>

        <p className="text-muted">
          Internal Cybersecurity Awareness Management System
        </p>

        <span className="badge bg-success">
          Frontend running successfully
        </span>
      </div>
    </div>
  );
}

test('renders learn react link', () => {
  render(<App />);
  const linkElement = screen.getByText(/learn react/i);
  expect(linkElement).toBeInTheDocument();
}

export default App;

