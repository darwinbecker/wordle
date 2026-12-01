import { render, screen } from "@testing-library/react";
import { Info } from "./Info";

describe("Info version", () => {
  const originalVersion = process.env.REACT_APP_VERSION;

  afterEach(() => {
    if (originalVersion === undefined) {
      delete process.env.REACT_APP_VERSION;
    } else {
      process.env.REACT_APP_VERSION = originalVersion;
    }
  });

  it("shows the build version", () => {
    process.env.REACT_APP_VERSION = "abc123";
    render(<Info />);

    expect(screen.getByText("Version: abc123")).toBeInTheDocument();
  });

  it("indicates when no version was provided", () => {
    delete process.env.REACT_APP_VERSION;
    render(<Info />);

    expect(screen.getByText("Version: Nicht angegeben")).toBeInTheDocument();
  });
});
