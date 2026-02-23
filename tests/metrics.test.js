const request = require("supertest");
const express = require("express");
const app = require("../src/app");

describe("Metrics API", () => {
  it("should return summary metrics", async () => {
    const res = await request(app).get("/api/v1/metrics/summary");
    expect(res.statusCode).toBe(200);
  });
});