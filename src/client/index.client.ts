import React from "@rbxts/react";
import { createRoot } from "@rbxts/react-roblox";

const player = game.GetService("Players").LocalPlayer;
const playerGui = player.WaitForChild("PlayerGui");
const root = createRoot(playerGui);
root.render(React.createElement("screengui"));
