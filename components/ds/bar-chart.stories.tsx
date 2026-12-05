import * as React from "react"
import type { Meta, StoryObj } from "@storybook/nextjs-vite"
import { expect, waitFor, within } from "storybook/test"
import { TrendingUp, Info } from "lucide-react"
import { BarChart } from "@/components/ds/bar-chart"
import { formatValue } from "@/lib/format-utils"

const meta = {
  title: "Data Display/BarChart",
  component: BarChart,
  tags: ["autodocs"],
  parameters: {
    layout: "padded",
    docs: {
      description: {
        component: [
          "A responsive bar chart built on **Recharts** with shadcn semantic color tokens.",
          "",
          "Supports vertical bars (pointing up) and horizontal bars (pointing right), multi-series side-by-side or stacked, optional title/subtitle header, and a footer slot.",
          "",
          "Pass `dataKeys` as plain strings for automatic coloring, or as `{ key, label, color }` objects for per-series control.",
          "",
          "---",
          "",
          "## Data API",
          "",
          "### `data`",
          "",
          "An array of objects where each object represents a row or category. Every object key must be a `string` and every value must be a `string | number`.",
          "",
          "```tsx",
          "// Single series — one numeric field per object",
          "const data = [",
          '  { month: "Jan", revenue: 42000 },',
          '  { month: "Feb", revenue: 58000 },',
          '  { month: "Mar", revenue: 51000 },',
          "]",
          "",
          "// Multi series — two or more numeric fields per object",
          "const data = [",
          '  { dept: "Engineering", enrolled: 320, active: 285 },',
          '  { dept: "Medicine", enrolled: 180, active: 162 },',
          "]",
          "",
          "// String values are allowed — they render as-is on the category axis",
          "// and as labels on tooltips (no charting math is applied to strings).",
          "const data = [",
          '  { quarter: "Q1", status: "On track", budget: 120000 },',
          "]",
          "```",
          "",
          "If your backend returns numbers as strings, parse them to `number` before passing.",
          'Dates should be pre-formatted into human-readable strings (e.g. `"Jan"`, `"2025 Q1"`).',
          "",
          "> **Type:** `Record<string, string | number>[]`",
          "",
          "### `categoryKey`",
          "",
          "The object key used for the **category axis** — X axis on vertical orientation, Y axis on horizontal orientation. Each unique value in this field becomes a bar group.",
          "",
          "```tsx",
          'categoryKey="month"  // "Jan", "Feb", "Mar" → each gets a bar group',
          'categoryKey="dept"   // "Engineering", "Medicine" → each gets a bar group',
          "```",
          "",
          "> **Type:** `string`  •  **Required**",
          "",
          "### `dataKeys`",
          "",
          "Which object keys to render as bars. Accepts two shapes:",
          "",
          "**1. Plain strings** — uses the key as both the data accessor and the legend label:",
          "```tsx",
          'dataKeys={["revenue"]}',
          'dataKeys={["enrolled", "active"]}',
          "```",
          "",
          "**2. Objects `{ key, label?, color? }`** — full control over display and styling:",
          "```tsx",
          "dataKeys=[",
          '  { key: "enrolled", label: "Enrolled" },',
          '  { key: "active",  label: "Active",  color: "var(--chart-3)" },',
          "]",
          "```",
          "",
          "| Field | Type | Required | Description |",
          "| --- | --- | --- | --- |",
          "| `key` | `string` | ✓ | Object key to read from each row in `data` |",
          "| `label` | `string` | — | Legend/tooltip label; falls back to `key` if omitted |",
          "| `color` | `string` | — | Any CSS color value (e.g. `var(--primary)`, `oklch(...)`, `#hex`); defaults to the next `--chart-N` token |",
          "",
          "> **Type:** `BarChartKey[] | string[]`  •  **Required**",
          "",
          "### Putting it together",
          "",
          "```tsx",
          'import { BarChart } from "@/components/ds/bar-chart"',
          "",
          "function RevenueChart() {",
          "  const data = [",
          '    { month: "Jan", revenue: 42000, forecast: 40000 },',
          '    { month: "Feb", revenue: 58000, forecast: 55000 },',
          "  ]",
          "",
          "  return (",
          "    <BarChart",
          '      title="Monthly Revenue"',
          '      subtitle="Actual vs forecast"',
          "      data={data}",
          '      categoryKey="month"',
          "      dataKeys={[",
          '        { key: "revenue",  label: "Actual" },',
          '        { key: "forecast", label: "Forecast", color: "var(--chart-3)" },',
          "      ]}",
          "      height={300}",
          "    />",
          "  )",
          "}",
          "```",
          "",
          "---",
          "",
          "## Color Tokens",
          "",
          "By default, each series maps to the next `--chart-N` token in order. These tokens are defined in your `globals.css` and adapt automatically to every theme (light, dark, and any color preset).",
          "",
          "| Series | CSS Variable | Override in `globals.css` |",
          "| --- | --- | --- |",
          "| **1st series** | `--chart-1` | `--chart-1: oklch(...)` |",
          "| **2nd series** | `--chart-2` | `--chart-2: oklch(...)` |",
          "| **3rd series** | `--chart-3` | `--chart-3: oklch(...)` |",
          "| **4th series** | `--chart-4` | `--chart-4: oklch(...)` |",
          "| **5th series** | `--chart-5` | `--chart-5: oklch(...)` |",
          "",
          "You can also pass any arbitrary CSS value to `color` on a `BarChartKey` — for example `var(--primary)`, `var(--destructive)`, or a raw `oklch(...)` value.",
          "",
          "## Other Semantic Tokens Used",
          "",
          "| Element | CSS Variable |",
          "| --- | --- |",
          "| **Tooltip background** | `--card` / `--card-foreground` |",
          "| **Tooltip border** | `--border` |",
          "| **Grid lines** | `--border` |",
          "| **Axis labels** | `--muted-foreground` |",
          "| **Hover cursor** | `--muted` |",
          "| **Footer border** | `--border` |",
          "",
          "---",
          "",
          "## Component Props",
          "",
          "| Prop | Type | Default | Description |",
          "| --- | --- | --- | --- |",
          "| `data` | `Record<string, string \\| number>[]` | — | (required) Chart data |",
          "| `dataKeys` | `BarChartKey[] \\| string[]` | — | (required) Keys to render as bars |",
          "| `categoryKey` | `string` | — | (required) Object key for the category axis |",
          "| `title` | `string` | — | Optional title |",
          "| `subtitle` | `string` | — | Optional subtitle |",
          "| `footer` | `React.ReactNode` | — | Optional footer |",
          '| `orientation` | `BarOrientation` | `"vertical"` | Bar direction |',
          "| `height` | `number` | `280` | Chart height in px |",
          "| `showGrid` | `boolean` | `true` | Show background grid lines |",
          "| `showLegend` | `boolean` | `false` | Show legend |",
          '| `legendPosition` | `LegendPosition` | `"bottom"` | Legend position |',
          "| `showTooltip` | `boolean` | `true` | Show tooltip on hover |",
          "| `stacked` | `boolean` | `false` | Stack bars into a single column/row |",
          "| `barSize` | `number` | — | Fixed bar thickness in px |",
          "| `rounded` | `boolean` | `true` | Round the leading edge of each bar |",
          "| `valueFormatter` | `(value: number) => string` | — | Format the value axis ticks and tooltip |",
          "| `showBrush` | `boolean` | `false` | Range brush for scrolling and zooming the category axis |",
          "| `format` | `FormatPreset` | — | Format preset |",
          "| `decimals` | `number` | — | Decimal places |",
          "| `currency` | `string` | — | Currency symbol |",
          "| `abbreviate` | `boolean` | — | Abbreviate large numbers |",
          "| `loading` | `boolean` | `false` | Animated skeleton while data loads |",
          '| `locale` | `UILocale` | `"en-US"` | i18n locale |',
          "| `xAxisLabel` | `string` | — | Label centred on the category axis |",
          "| `yAxisLabel` | `string` | — | Label centred on the value axis |",
        ].join("\n"),
      },
    },
  },
  argTypes: {
    orientation: {
      control: "radio",
      options: ["vertical", "horizontal"],
      table: { defaultValue: { summary: "vertical" } },
    },
    legendPosition: {
      control: "inline-radio",
      options: ["top", "bottom", "left", "right"],
      table: { defaultValue: { summary: "bottom" } },
    },
    showGrid: {
      control: "boolean",
      table: { defaultValue: { summary: "true" } },
    },
    showLegend: {
      control: "boolean",
      table: { defaultValue: { summary: "false" } },
    },
    showTooltip: {
      control: "boolean",
      table: { defaultValue: { summary: "true" } },
    },
    showBrush: {
      control: "boolean",
      table: { defaultValue: { summary: "false" } },
    },
    stacked: {
      control: "boolean",
      table: { defaultValue: { summary: "false" } },
    },
    rounded: {
      control: "boolean",
      table: { defaultValue: { summary: "true" } },
    },
    height: {
      control: { type: "range", min: 150, max: 600, step: 10 },
      table: { defaultValue: { summary: "280" } },
    },
    barSize: {
      control: { type: "range", min: 8, max: 60, step: 2 },
      table: { defaultValue: { summary: "" } },
    },
    title: {
      control: "text",
      table: { defaultValue: { summary: "" } },
    },
    subtitle: {
      control: "text",
      table: { defaultValue: { summary: "" } },
    },
    xAxisLabel: {
      control: "text",
      table: { defaultValue: { summary: "" } },
    },
    yAxisLabel: {
      control: "text",
      table: { defaultValue: { summary: "" } },
    },
    categoryKey: {
      control: "text",
      table: { defaultValue: { summary: "" } },
    },
    locale: {
      control: "inline-radio",
      options: ["en-US", "pt-BR", "es-ES", "fr-FR"],
      table: { defaultValue: { summary: "en-US" } },
    },
    data: { table: { disable: true } },
    dataKeys: { table: { disable: true } },
    footer: { table: { disable: true } },
    valueFormatter: { table: { disable: true } },
    format: {
      control: "inline-radio",
      options: ["number", "currency", "percent", "compact"],
      table: { defaultValue: { summary: "" } },
    },
    decimals: {
      control: { type: "number", min: 0, max: 6 },
      table: { defaultValue: { summary: "" } },
    },
    currency: {
      control: "text",
      table: { defaultValue: { summary: "" } },
    },
    abbreviate: {
      control: "boolean",
      table: { defaultValue: { summary: "false" } },
    },
  },
} satisfies Meta<typeof BarChart>

export default meta
type Story = StoryObj<typeof meta>

// ── Shared data sets ───────────────────────────────────────────────────────

const monthlyRevenue = [
  { month: "Jan", revenue: 42000 },
  { month: "Feb", revenue: 58000 },
  { month: "Mar", revenue: 51000 },
  { month: "Apr", revenue: 73000 },
  { month: "May", revenue: 66000 },
  { month: "Jun", revenue: 89000 },
]

const enrollmentByDept = [
  { dept: "Engineering", enrolled: 320, active: 285 },
  { dept: "Medicine", enrolled: 180, active: 162 },
  { dept: "Law", enrolled: 240, active: 210 },
  { dept: "Letters", enrolled: 150, active: 128 },
  { dept: "Sciences", enrolled: 195, active: 175 },
]

const quarterlyBudget = [
  { quarter: "Q1", planned: 120000, actual: 98000, projected: 115000 },
  { quarter: "Q2", planned: 135000, actual: 142000, projected: 130000 },
  { quarter: "Q3", planned: 110000, actual: 105000, projected: 118000 },
  { quarter: "Q4", planned: 160000, actual: 0, projected: 155000 },
]

const absencesByCourse = [
  { course: "Calculus I", absences: 38 },
  { course: "Physics II", absences: 52 },
  { course: "Portuguese", absences: 21 },
  { course: "History", absences: 15 },
  { course: "Chemistry", absences: 44 },
  { course: "Biology", absences: 29 },
]

const formatUSD = (v: number) =>
  formatValue(v, "currency", { currency: "USD", abbreviate: true, decimals: 0 })

// ── Stories ────────────────────────────────────────────────────────────────

export const Default: Story = {
  parameters: {
    docs: {
      description: {
        story:
          "Default vertical bar chart showing monthly revenue from January to June 2025 with tooltips and rounded corners.",
      },
    },
  },
  args: {
    title: "Monthly Revenue",
    subtitle: "January – June 2025",
    data: monthlyRevenue,
    dataKeys: ["revenue"],
    categoryKey: "month",
    height: 280,
    showGrid: true,
    showTooltip: true,
    rounded: true,
    orientation: "vertical",
    showLegend: false,
    stacked: false,
    legendPosition: "bottom",
    showBrush: false,
    decimals: 0,
    abbreviate: false,
    loading: false,
    locale: "en-US",
    format: "currency",
    valueFormatter: formatUSD,
  },
}

export const Horizontal: Story = {
  parameters: {
    docs: {
      description: {
        story:
          "Horizontal bar chart showing absences per course with custom per-series color labels, ideal for reading long category names.",
      },
    },
  },
  args: {
    title: "Absences by Course",
    subtitle: "Semester 2025.1",
    data: absencesByCourse,
    dataKeys: [{ key: "absences", label: "Absences" }],
    categoryKey: "course",
    orientation: "horizontal",
    showGrid: true,
    rounded: true,
    height: 300,
  },
}

export const MultiSeries: Story = {
  parameters: {
    docs: {
      description: {
        story:
          "Multi-series vertical bar chart comparing enrolled versus active students per department with a legend and tooltip.",
      },
    },
  },
  args: {
    title: "Enrollment by Department",
    subtitle: "Enrolled vs. active students",
    data: enrollmentByDept,
    dataKeys: [
      { key: "enrolled", label: "Enrolled" },
      { key: "active", label: "Active" },
    ],
    categoryKey: "dept",
    showGrid: true,
    showLegend: true,
    showTooltip: true,
    rounded: true,
    height: 300,
  },
}

export const MultiSeriesHorizontal: Story = {
  parameters: {
    docs: {
      description: {
        story:
          "Multi-series horizontal bar chart comparing enrolled versus active students, combining legend support with horizontal orientation.",
      },
    },
  },
  args: {
    title: "Enrollment by Department",
    subtitle: "Enrolled vs. active students — horizontal orientation",
    data: enrollmentByDept,
    dataKeys: [
      { key: "enrolled", label: "Enrolled" },
      { key: "active", label: "Active" },
    ],
    categoryKey: "dept",
    orientation: "horizontal",
    showGrid: true,
    showLegend: true,
    rounded: true,
    height: 320,
  },
}

export const Stacked: Story = {
  parameters: {
    docs: {
      description: {
        story:
          "Stacked vertical bars comparing planned, actual, and projected budget across four quarters with a USD value formatter.",
      },
    },
  },
  args: {
    title: "Quarterly Budget",
    subtitle: "Planned · Actual · Projected",
    data: quarterlyBudget,
    dataKeys: [
      { key: "planned", label: "Planned" },
      { key: "actual", label: "Actual" },
      { key: "projected", label: "Projected" },
    ],
    categoryKey: "quarter",
    stacked: true,
    showGrid: true,
    showLegend: true,
    showTooltip: true,
    rounded: true,
    valueFormatter: formatUSD,
    height: 300,
  },
}

export const StackedHorizontal: Story = {
  parameters: {
    docs: {
      description: {
        story:
          "Stacked horizontal bars showing cumulative quarterly budget across planned, actual, and projected categories.",
      },
    },
  },
  args: {
    title: "Quarterly Budget",
    subtitle: "Cumulative by quarter — horizontal",
    data: quarterlyBudget,
    dataKeys: [
      { key: "planned", label: "Planned" },
      { key: "actual", label: "Actual" },
      { key: "projected", label: "Projected" },
    ],
    categoryKey: "quarter",
    orientation: "horizontal",
    stacked: true,
    showGrid: true,
    showLegend: true,
    rounded: true,
    valueFormatter: formatUSD,
    height: 260,
  },
}

export const WithFooter: Story = {
  parameters: {
    docs: {
      description: {
        story:
          "Monthly revenue bar chart with a custom footer slot containing a trend indicator and update timestamp.",
      },
    },
  },
  args: {
    title: "Monthly Revenue",
    subtitle: "Year-to-date 2025",
    data: monthlyRevenue,
    dataKeys: [{ key: "revenue", label: "Revenue", color: "var(--chart-2)" }],
    categoryKey: "month",
    showGrid: true,
    showTooltip: true,
    rounded: true,
    valueFormatter: formatUSD,
    footer: (
      <div className="flex w-full items-center justify-between">
        <span className="flex items-center gap-1.5">
          <TrendingUp className="size-3.5 text-success" />
          <span>Up 18% over the last 3 months</span>
        </span>
        <span className="flex items-center gap-1 text-muted-foreground/70">
          <Info className="size-3" />
          Updated today
        </span>
      </div>
    ),
  },
}

export const CustomColors: Story = {
  parameters: {
    docs: {
      description: {
        story:
          "Bar chart using `var(--primary)` and `var(--chart-3)` as per-series color overrides instead of the default chart tokens.",
      },
    },
  },
  args: {
    title: "Enrollment by Department",
    subtitle: "Using var(--primary) and var(--chart-3) as series colors",
    data: enrollmentByDept,
    dataKeys: [
      { key: "enrolled", label: "Enrolled", color: "var(--primary)" },
      { key: "active", label: "Active", color: "var(--chart-3)" },
    ],
    categoryKey: "dept",
    showGrid: true,
    showLegend: true,
    rounded: true,
    height: 300,
  },
}

export const NoDecoration: Story = {
  parameters: {
    docs: {
      description: {
        story:
          "Minimal bar chart with grid, tooltips, and rounded corners disabled — a compact chart with a fixed bar size.",
      },
    },
  },
  args: {
    data: monthlyRevenue,
    dataKeys: ["revenue"],
    categoryKey: "month",
    showGrid: false,
    showTooltip: false,
    rounded: false,
    barSize: 24,
    height: 200,
  },
}

export const WithAxisLabels: Story = {
  args: {
    data: monthlyRevenue,
    dataKeys: ["revenue"],
    categoryKey: "month",
  },
  parameters: {
    docs: {
      description: {
        story:
          "Pass `xAxisLabel` and `yAxisLabel` to render centred axis titles. The chart bottom and left margins are automatically expanded to prevent clipping. Works in both `vertical` and `horizontal` orientations.",
      },
    },
  },
  render: () => (
    <div className="flex flex-col gap-8">
      <BarChart
        title="Vertical — with axis labels"
        subtitle="xAxisLabel + yAxisLabel"
        data={monthlyRevenue}
        dataKeys={[{ key: "revenue", label: "Revenue" }]}
        categoryKey="month"
        showGrid
        showTooltip
        rounded
        valueFormatter={formatUSD}
        xAxisLabel="Month"
        yAxisLabel="Revenue (USD)"
        height={300}
      />
      <BarChart
        title="Horizontal — with axis labels"
        subtitle="xAxisLabel + yAxisLabel in horizontal orientation"
        data={absencesByCourse}
        dataKeys={[{ key: "absences", label: "Absences" }]}
        categoryKey="course"
        orientation="horizontal"
        showGrid
        rounded
        xAxisLabel="Number of Absences"
        yAxisLabel="Course"
        height={300}
      />
    </div>
  ),
}

// 24-month dataset — enough data to make the brush worth dragging
const enrollmentTwoYears = [
  { month: "Jan/24", enrolled: 3100, graduated: 210 },
  { month: "Feb/24", enrolled: 3250, graduated: 195 },
  { month: "Mar/24", enrolled: 3480, graduated: 230 },
  { month: "Apr/24", enrolled: 3310, graduated: 245 },
  { month: "May/24", enrolled: 3620, graduated: 260 },
  { month: "Jun/24", enrolled: 3540, graduated: 280 },
  { month: "Jul/24", enrolled: 3190, graduated: 190 },
  { month: "Aug/24", enrolled: 3720, graduated: 220 },
  { month: "Sep/24", enrolled: 3850, graduated: 270 },
  { month: "Oct/24", enrolled: 3780, graduated: 255 },
  { month: "Nov/24", enrolled: 3640, graduated: 240 },
  { month: "Dec/24", enrolled: 3500, graduated: 300 },
  { month: "Jan/25", enrolled: 3200, graduated: 225 },
  { month: "Feb/25", enrolled: 3380, graduated: 210 },
  { month: "Mar/25", enrolled: 3590, graduated: 250 },
  { month: "Apr/25", enrolled: 3420, graduated: 265 },
  { month: "May/25", enrolled: 3740, graduated: 285 },
  { month: "Jun/25", enrolled: 3660, graduated: 295 },
  { month: "Jul/25", enrolled: 3300, graduated: 200 },
  { month: "Aug/25", enrolled: 3890, graduated: 240 },
  { month: "Sep/25", enrolled: 4020, graduated: 290 },
  { month: "Oct/25", enrolled: 3950, graduated: 275 },
  { month: "Nov/25", enrolled: 3810, graduated: 260 },
  { month: "Dec/25", enrolled: 3680, graduated: 320 },
]

export const WithBrush: Story = {
  parameters: {
    docs: {
      description: {
        story:
          "Multi-series bar chart with a brush slider for interactive range selection across 24 months of enrollment and graduation data.",
      },
    },
  },
  args: {
    title: "Enrollment & Graduations — 2024–2025",
    subtitle: "Drag the handles at the bottom to zoom in on a time range",
    data: enrollmentTwoYears,
    dataKeys: [
      { key: "enrolled", label: "Enrolled" },
      { key: "graduated", label: "Graduated", color: "var(--chart-3)" },
    ],
    categoryKey: "month",
    showGrid: true,
    showLegend: true,
    showTooltip: true,
    showBrush: true,
    rounded: true,
    height: 340,
  },
}

export const WithBrushStacked: Story = {
  parameters: {
    docs: {
      description: {
        story:
          "Stacked bar chart with a brush slider combining stacked series and interactive range zoom for semester comparison.",
      },
    },
  },
  args: {
    title: "Enrollment & Graduations — stacked view",
    subtitle: "showBrush + stacked — scroll to compare semester peaks",
    data: enrollmentTwoYears,
    dataKeys: [
      { key: "enrolled", label: "Enrolled" },
      { key: "graduated", label: "Graduated", color: "var(--chart-3)" },
    ],
    categoryKey: "month",
    stacked: true,
    showGrid: true,
    showLegend: true,
    showTooltip: true,
    showBrush: true,
    rounded: true,
    height: 340,
  },
}

export const LocalePTBR: Story = {
  parameters: {
    docs: {
      description: {
        story:
          "Monthly revenue chart with Portuguese locale and BRL currency formatting demonstrating internationalization support.",
      },
    },
  },
  args: {
    title: "Receita Mensal",
    subtitle: "Janeiro – Junho 2025",
    data: monthlyRevenue,
    dataKeys: ["revenue"],
    categoryKey: "month",
    showGrid: true,
    showTooltip: true,
    rounded: true,
    valueFormatter: (v) =>
      formatValue(v, "currency", {
        currency: "BRL",
        abbreviate: true,
        decimals: 0,
        locale: "en-US",
      }),
    locale: "en-US",
  },
}

// ── Loading & Empty ────────────────────────────────────────────────────────

function LoadingDemo(props: React.ComponentProps<typeof BarChart>) {
  const [loading, setLoading] = React.useState(true)

  React.useEffect(() => {
    if (!loading) return
    const t = setTimeout(() => setLoading(false), 2500)
    return () => clearTimeout(t)
  }, [loading])

  return (
    <div className="flex flex-col gap-3">
      <BarChart {...props} loading={loading} />
      <div className="flex items-center gap-3 px-1">
        <button
          onClick={() => setLoading(true)}
          className="inline-flex items-center gap-1.5 rounded-md border border-border px-3 py-1.5 text-xs text-muted-foreground transition-colors hover:border-foreground/30 hover:text-foreground"
        >
          ↺ Simulate reload
        </button>
        <span className="text-xs text-muted-foreground">
          {loading ? "Fetching data…" : "Data loaded"}
        </span>
      </div>
    </div>
  )
}

const monthlyBalance = [
  { month: "Jan", balance: 12000 },
  { month: "Feb", balance: -8000 },
  { month: "Mar", balance: 15000 },
  { month: "Apr", balance: -3000 },
  { month: "May", balance: 9000 },
  { month: "Jun", balance: -14000 },
]

const yearlyFlow = Array.from({ length: 8 }, (_, i) => ({
  year: String(2018 + i),
  opened: 20 + i * 14,
  closed: -(3 + i * 2),
}))

export const NegativeValues: Story = {
  parameters: {
    docs: {
      description: {
        story:
          "Negative values are detected automatically: the value axis includes 0, a baseline separates gains from losses, and each bar is rounded at its outer end (up for positive, down for negative).",
      },
    },
  },
  args: {
    title: "Monthly Balance",
    subtitle: "Gains above the baseline, losses below",
    data: monthlyBalance,
    dataKeys: [{ key: "balance", label: "Balance" }],
    categoryKey: "month",
    valueFormatter: formatUSD,
    height: 280,
  },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    // The axis must include the negative range (it used to be clipped at 0).
    await waitFor(() => expect(canvas.getByText("-$10K")).toBeInTheDocument())
    await expect(canvas.getByText("$0")).toBeInTheDocument()
  },
}

export const StackedDiverging: Story = {
  parameters: {
    docs: {
      description: {
        story:
          "Diverging stack: with `stacked`, positive series stack above the baseline and negative ones below it. Use `valueFormatter` to show the absolute value on the ticks and tooltip.",
      },
    },
  },
  args: {
    title: "Opened vs closed per year",
    subtitle: "Opened above the axis, closed below",
    data: yearlyFlow,
    dataKeys: [
      { key: "opened", label: "Opened", color: "var(--chart-1)" },
      { key: "closed", label: "Closed", color: "var(--chart-5)" },
    ],
    categoryKey: "year",
    stacked: true,
    showLegend: true,
    legendPosition: "top",
    valueFormatter: (v: number) => String(Math.abs(v)),
    height: 300,
  },
  play: async ({ canvasElement }) => {
    // One rounded <path> per bar, each on its own side of the baseline.
    await waitFor(() => {
      const bars = canvasElement.querySelectorAll(".recharts-bar-rectangle")
      expect(bars.length).toBe(16)
    })
  },
}

export const Loading: Story = {
  name: "Loading State",
  parameters: {
    docs: {
      description: {
        story:
          "Pass `loading={true}` to replace the chart with an animated skeleton. Each bar pulses in a wave cascade (left → right) with staggered delays. The skeleton mirrors the presence of `title`, `subtitle`, and `footer` props — only the sections you pass are included in the skeleton layout.\n\nClick **Simulate reload** to replay the transition.",
      },
    },
  },
  args: {
    title: "Monthly Revenue",
    subtitle: "January – June 2025",
    data: monthlyRevenue,
    dataKeys: [{ key: "revenue", label: "Revenue" }],
    categoryKey: "month",
    showGrid: true,
    showTooltip: true,
    rounded: true,
    valueFormatter: formatUSD,
    footer: (
      <div className="flex w-full items-center justify-between">
        <span className="flex items-center gap-1.5">
          <TrendingUp className="size-3.5 text-success" />
          <span>Up 18% over the last 3 months</span>
        </span>
        <span className="flex items-center gap-1 text-muted-foreground/70">
          <Info className="size-3" />
          Updated today
        </span>
      </div>
    ),
  },
  render: (args) => <LoadingDemo {...args} />,
}

export const EmptyState: Story = {
  parameters: {
    docs: {
      description: {
        story:
          "When `data` is an empty array, the chart renders a placeholder with a dashed border instead of an empty axes grid. The `title`, `subtitle`, and `footer` slots remain visible so the card context is preserved.",
      },
    },
  },
  args: {
    title: "Monthly Revenue",
    subtitle: "January – June 2025",
    data: [],
    dataKeys: ["revenue"],
    categoryKey: "month",
    height: 280,
  },
}

export const LegendPositions: Story = {
  parameters: {
    docs: {
      description: {
        story:
          "Grid of four bar charts demonstrating all four legend positions (top, right, bottom, left) for side-by-side comparison.",
      },
    },
  },
  args: {
    data: enrollmentByDept,
    dataKeys: ["enrolled", "active"],
    categoryKey: "dept",
  },
  render: () => (
    <div className="grid grid-cols-2 gap-6">
      {(["top", "right", "bottom", "left"] as const).map((pos) => (
        <BarChart
          key={pos}
          title={`legendPosition="${pos}"`}
          data={enrollmentByDept}
          dataKeys={[
            { key: "enrolled", label: "Enrolled" },
            { key: "active", label: "Active" },
          ]}
          categoryKey="dept"
          showLegend
          legendPosition={pos}
          showGrid
          showTooltip
          rounded
          height={240}
        />
      ))}
    </div>
  ),
}
