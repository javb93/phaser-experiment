// src/PhaserGame.tsx
import { useEffect, useRef } from "react";
import Phaser from "phaser";

class MainScene extends Phaser.Scene {
  constructor() {
    super("main");
  }

  preload() {
    // Served from public/assets/logo.png
    this.load.image("logo", "/assets/logo.png");
  }

  create() {
    const { width, height } = this.scale;

    const logo = this.add.image(width / 2, height / 2, "logo");
    logo.setScale(0.3);
    this.tweens.add({
      targets: logo,
      y: height / 2 + 50,
      duration: 1000,
      yoyo: true,
      repeat: -1,
    });
  }
}

export function PhaserGame() {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const gameRef = useRef<Phaser.Game | null>(null);

  useEffect(() => {
    // Avoid creating the game twice (React StrictMode mounts twice in dev)
    if (!containerRef.current || gameRef.current) return;

    const config: Phaser.Types.Core.GameConfig = {
      type: Phaser.AUTO,
      width: 500,
      height: 400,
      parent: containerRef.current, // mount into this div
      backgroundColor: "#1e1e2f",
      physics: {
        default: "arcade",
        arcade: {
          gravity: { x: 0, y: 0 },
        },
      },
      scene: [MainScene],
    };

    gameRef.current = new Phaser.Game(config);

    return () => {
      // Clean up on unmount
      gameRef.current?.destroy(true);
      gameRef.current = null;
    };
  }, []);

  return (
    <div
      ref={containerRef}
      style={{
        width: 400,
        height: 400,
        margin: "0 auto",
        border: "1px solid #333",
      }}
    />
  );
}
