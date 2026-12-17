# HelpDeskPro
        **IT Support Ticket Management.**

        ## Features
        - Create, view, update and delete records
- MongoDB persistence through Mongoose
- Search and status filtering
- Dashboard counters and responsive React interface
- Input validation and centralized API error responses

        ## Stack
        React + Vite, Node.js, Express.js, MongoDB, Mongoose.

        ## Architecture
        - `client/`: React frontend and responsive interface.
        - `server/src/models/`: Mongoose data model.
        - `server/src/routes/`: REST API endpoints.
        - `server/src/server.js`: Express app, database connection, and error handling.

        ## Run locally
        Requirements: Node.js 18+, npm, MongoDB local or Atlas.
        1. `cd server && npm install`
        2. Copy `.env.example` to `.env` and set your MongoDB connection string.
        3. Run `npm run dev` in `server/`.
        4. In another terminal: `cd client && npm install && npm run dev`.
        5. Open `http://localhost:5173`.

        ## API endpoints
        Base path: `/api/helpdeskpro`
        - `GET /api/health` – health check
        - `GET /api/helpdeskpro?search=&status=` – list/search/filter
        - `POST /api/helpdeskpro` – create
        - `GET /api/helpdeskpro/:id` – read one
        - `PATCH /api/helpdeskpro/:id` – update
        - `DELETE /api/helpdeskpro/:id` – delete

        ## Example data
        ```json
        {
  "subject": "Unable to connect to VPN",
  "requester": "Lakshmi",
  "category": "Network",
  "priority": "High",
  "status": "Open",
  "assignedTo": "Support Team",
  "description": "VPN connection fails after sign-in.",
  "resolution": ""
}
        ```

        ## Test checklist
        - [ ] Health endpoint returns HTTP 200.
        - [ ] Create a record and verify it is stored in MongoDB.
        - [ ] Reload the page and verify persistence.
        - [ ] Update and delete a record.
        - [ ] Verify search and status filters.
        - [ ] Try an invalid record ID and confirm a JSON error response.
        - [ ] Verify the app reports a connection error if MongoDB is unavailable.

        ## Code0 development log – complete this truthfully
        The assessment requires Code0 usage. Install: https://marketplace.visualstudio.com/items?itemName=frigga.code0

        Do these activities using Code0, save your actual prompts, independently verify the result, and replace the placeholders below. Do not claim work you did not perform.

        | Activity | Ask Code0 to help with | Independent verification | Actual outcome |
        |---|---|---|---|
        | 1 | Explain the React → Express → Mongoose request flow | Trace a form submission through the code | Fill after doing |
        | 2 | Review API validation and error handling | Test valid and invalid requests | Fill after doing |
        | 3 | Explain the Mongoose model and DB connection | Create a record and verify it in MongoDB | Fill after doing |
        | 4 | Debug a real issue encountered | Reproduce before and after the fix | Fill after doing |
        | 5 | Suggest a refactor or test cases | Review changes and run checks | Fill after doing |

        ## Screenshots and demo
        Add genuine screenshots from your running app under `docs/` and link them here. Include a short screen-recording link if available. Do not use mock screenshots as evidence.

        ## Limitations
        This starter is a single-workspace CRUD app. Authentication, role-based permissions, pagination, automated integration tests, and production deployment hardening are not included. Implement and document any extensions you actually complete.

        ## Team contributions
        Add the real contributor names and the work each person performed.
