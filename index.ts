#!/usr/bin/env bun

import { Command } from "commander";
import { runWakeup } from "./tui/wakeup";

const program = new Command();

program
  .name("solis")
  .description("A simple CLI for managing your desktop tasks")
  .version("0.0.1");

program
    .command("wakeup")
    .description("Show the banner and pick cli or telegram mode")
    .action(async () => {
      await runWakeup();
    });

program.parse(process.argv);