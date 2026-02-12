"use client";
import { Button } from '@mui/material';

import Link from "@mui/material/Link";
import { RouterLink } from "src/routes/components";

export default function Page() {
  return (
    <main style={{ padding: 24 }}>
      <h1>Assignment 3: My New Page</h1>

      <p>
        <strong>URL:</strong> /a3-matthew
      </p>

      <p>
        <strong>File:</strong> src/app/a3-matthew/page.jsx
      </p>

      <Link component={RouterLink} href="/">
        Back to Home
      </Link>
        <br></br>
        <br></br>
      <Button variant="contained">
        Back to Home
      </Button>
    </main>
  );
}