import fs from "fs";
import path from "path";

export default function handler(req, res) {
  const { dimension } = req.query;
  const requestId = req.headers?.["x-vercel-id"] || req.headers?.["x-request-id"];
  let stage = "validate-request";

  try {
    if (
      typeof dimension !== "string" ||
      !/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(dimension)
    ) {
      return res.status(400).json({
        error: "A valid insight dimension is required.",
        code: "INVALID_DIMENSION",
      });
    }

    stage = "resolve-content-directory";
    const insightsRoot =
      [
        path.join(process.cwd(), "client", "public", "insights"),
        path.join(process.cwd(), "public", "insights"),
      ].find((candidate) => fs.existsSync(candidate)) ||
      path.join(process.cwd(), "client", "public", "insights");

    if (!fs.existsSync(insightsRoot)) {
      const error = new Error(
        `Insight content directory not found: ${insightsRoot}`
      );
      error.code = "INSIGHTS_CONTENT_NOT_BUNDLED";
      throw error;
    }

    const dirPath = path.join(insightsRoot, dimension, "insights");
    if (!fs.existsSync(dirPath)) {
      // Return empty array for dimensions without insights yet
      return res.status(200).json([]);
    }

    stage = "list-insights";
    const files = fs
      .readdirSync(dirPath)
      .filter((file) => file.endsWith(".md"))
      .sort((a, b) => b.localeCompare(a));

    stage = "read-insight-files";
    const insights = files.map((file) => {
      const filePath = path.join(dirPath, file);
      const content = fs.readFileSync(filePath, "utf-8");

      return {
        title: file.replace(".md", ""),
        category: dimension,
        content,
      };
    });

    return res.status(200).json(insights);
  } catch (err) {
    console.error("[insights-api] request failed", {
      dimension,
      stage,
      requestId,
      code: err.code,
      message: err.message,
      stack: err.stack,
    });

    return res.status(500).json({
      error:
        err.code === "INSIGHTS_CONTENT_NOT_BUNDLED"
          ? "Insight content is missing from this deployment."
          : "The server could not read insight content.",
      code: err.code || "INSIGHTS_REQUEST_FAILED",
      requestId,
    });
  }
}
