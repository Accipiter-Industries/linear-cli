import { snapshotTest } from "@cliffy/testing"
import { listCommand } from "../../../src/commands/issue/issue-list.ts"
import {
  commonDenoArgs,
  setupMockLinearServer,
} from "../../utils/test-helpers.ts"

// Test help output
await snapshotTest({
  name: "Issue List Command - Help Text",
  meta: import.meta,
  colors: false,
  args: ["--help"],
  denoArgs: commonDenoArgs,
  async fn() {
    await listCommand.parse()
  },
})

await snapshotTest({
  name: "Issue List Command - Includes Due Date Column",
  meta: import.meta,
  colors: false,
  args: [
    "--team",
    "BIS",
    "--all-assignees",
    "--all-states",
    "--sort",
    "priority",
    "--limit",
    "2",
    "--no-pager",
  ],
  denoArgs: commonDenoArgs,
  async fn() {
    const { cleanup } = await setupMockLinearServer([
      {
        queryName: "GetIssuesForState",
        response: {
          data: {
            issues: {
              nodes: [
                {
                  id: "issue-1",
                  identifier: "BIS-749",
                  title:
                    "Linear CLI: surface due dates for issue list and issue view --json",
                  priority: 2,
                  estimate: null,
                  dueDate: "2026-04-30",
                  assignee: {
                    initials: "GN",
                  },
                  state: {
                    id: "state-1",
                    name: "Backlog",
                    color: "#bec2c8",
                  },
                  labels: {
                    nodes: [],
                  },
                  updatedAt: "2026-04-17T12:00:00Z",
                },
                {
                  id: "issue-2",
                  identifier: "BIS-748",
                  title: "Another task without a due date",
                  priority: 3,
                  estimate: null,
                  dueDate: null,
                  assignee: null,
                  state: {
                    id: "state-2",
                    name: "Todo",
                    color: "#4cb782",
                  },
                  labels: {
                    nodes: [],
                  },
                  updatedAt: "2026-04-16T12:00:00Z",
                },
              ],
              pageInfo: {
                hasNextPage: false,
                endCursor: null,
              },
            },
          },
        },
      },
    ])

    try {
      await listCommand.parse()
    } finally {
      await cleanup()
    }
  },
})

await snapshotTest({
  name: "Issue List Command - Includes Due Date Column Without Assignee Column",
  meta: import.meta,
  colors: false,
  args: [
    "--team",
    "BIS",
    "--all-states",
    "--sort",
    "priority",
    "--limit",
    "1",
    "--no-pager",
  ],
  denoArgs: commonDenoArgs,
  async fn() {
    const { cleanup } = await setupMockLinearServer([
      {
        queryName: "GetIssuesForState",
        response: {
          data: {
            issues: {
              nodes: [
                {
                  id: "issue-1",
                  identifier: "BIS-749",
                  title:
                    "Linear CLI: surface due dates for issue list and issue view --json",
                  priority: 2,
                  estimate: null,
                  dueDate: "2026-04-30",
                  assignee: {
                    initials: "GN",
                  },
                  state: {
                    id: "state-1",
                    name: "Backlog",
                    color: "#bec2c8",
                  },
                  labels: {
                    nodes: [],
                  },
                  updatedAt: "2026-04-17T12:00:00Z",
                },
              ],
              pageInfo: {
                hasNextPage: false,
                endCursor: null,
              },
            },
          },
        },
      },
    ])

    try {
      await listCommand.parse()
    } finally {
      await cleanup()
    }
  },
})
