"use strict";

(() => {
  if (!matchMedia("(pointer: coarse)").matches && document.body.dataset.demo === "garage") return;
  const held = new Map();

  function sendKey(code, down) {
    let key = code;
    if (code === "Space") key = " ";
    if (code === "ShiftLeft") key = "Shift";
    if (code.startsWith("Key")) key = code.substring(3).toLowerCase();
    window.dispatchEvent(new KeyboardEvent(down ? "keydown" : "keyup", {
      key, code, bubbles: true, cancelable: true
    }));
  }

  function release(pointerId) {
    const button = held.get(pointerId);
    if (!button) return;
    held.delete(pointerId);
    if ([...held.values()].includes(button)) return;
    button.classList.remove("pressed");
    sendKey(button.dataset.key, false);
  }

  function pad(name, keys) {
    const group = document.createElement("div");
    group.className = "touch-pad " + name;
    for (const [code, label, description] of keys) {
      const button = document.createElement("button");
      button.type = "button";
      button.dataset.key = code;
      button.textContent = label;
      button.setAttribute("aria-label", description || label);
      button.addEventListener("pointerdown", event => {
        event.preventDefault();
        button.setPointerCapture(event.pointerId);
        held.set(event.pointerId, button);
        button.classList.add("pressed");
        sendKey(code, true);
      });
      for (const type of ["pointerup", "pointercancel", "lostpointercapture"]) {
        button.addEventListener(type, event => release(event.pointerId));
      }
      group.append(button);
    }
    document.body.append(group);
  }

  function resetInput() {
    for (const id of held.keys()) release(id);
  }
  window.addEventListener("blur", resetInput);
  document.addEventListener("visibilitychange", resetInput);

  const left = ["ArrowLeft", "←", "向左"];
  const right = ["ArrowRight", "→", "向右"];

  function garage() {
    pad("walk", [["ArrowUp", "↑", "前进"], left, ["ArrowDown", "↓", "后退"], right]);
    pad("steer", [left, right]);
    pad("boost", [["KeyC", "镜头"], ["Space", "氮气"]]);
  }

  function nine() {
    pad("move", [["ArrowDown", "↓", "下落"], ["KeyF", "互动"], left, right]);
    pad("action-pad", [
      ["KeyE", "技能"], ["KeyQ", "大招"], ["ShiftLeft", "冲刺"],
      ["Space", "跳跃"], ["KeyJ", "射击"]
    ]);

    const screen = document.getElementById("game");
    let aiming = null;
    function aim(event) {
      const rect = screen.getBoundingClientRect();
      Input.mouse.x = (event.clientX - rect.left) * screen.width / rect.width;
      Input.mouse.y = (event.clientY - rect.top) * screen.height / rect.height;
      Input.mouse.moved = true;
    }
    function stopAiming() {
      aiming = null;
      Input.mouse.down = false;
      Input.mouse.moved = false;
    }
    screen.addEventListener("pointerdown", event => {
      event.preventDefault();
      Sfx.ensure();
      if (Game.state === "loading") return;
      if (Game.dialogue || !["run", "boss"].includes(Game.state)) {
        sendKey("Enter", true);
        sendKey("Enter", false);
        return;
      }
      if (aiming !== null) return;
      aiming = event.pointerId;
      screen.setPointerCapture(aiming);
      aim(event);
      Input.mouse.pressed = true;
      Input.mouse.down = true;
    });
    screen.addEventListener("pointermove", event => {
      if (event.pointerId === aiming) aim(event);
    });
    for (const type of ["pointerup", "pointercancel", "lostpointercapture"]) {
      screen.addEventListener(type, event => {
        if (event.pointerId === aiming) stopAiming();
      });
    }
    window.addEventListener("blur", stopAiming);
    document.addEventListener("visibilitychange", stopAiming);
  }

  function witch() {
    // A tap selects a card. A long press opens the original inspection view.
    let press;
    function cancel() {
      if (press) clearTimeout(press.timer);
      press = null;
    }
    document.addEventListener("pointerdown", event => {
      const game = window.witchOath;
      if (event.pointerType !== "touch" || game?.mode !== "table" || game.overlay) return;
      if (event.target !== game.stage.renderer.domElement) return;
      const card = game.table.pick(event.clientX, event.clientY);
      if (!card?.mine || !game.game?.obs?.canPlay) return;
      event.preventDefault();
      event.stopPropagation();
      if (press) return;
      event.target.setPointerCapture(event.pointerId);
      press = {
        id: event.pointerId, card, x: event.clientX, y: event.clientY,
        timer: setTimeout(() => {
          cancel();
          if (game.mode === "table" && !game.overlay) game.openInspect(card.def, card.id, 0);
        }, 450)
      };
    }, true);
    document.addEventListener("pointermove", event => {
      if (event.pointerId !== press?.id) return;
      if (Math.hypot(event.clientX - press.x, event.clientY - press.y) > 14) cancel();
    });
    document.addEventListener("pointerup", event => {
      if (event.pointerId !== press?.id) return;
      const card = press.card;
      cancel();
      const game = window.witchOath;
      if (game.mode === "table" && !game.overlay) game.toggleSelect(card.id);
    });
    document.addEventListener("pointercancel", cancel);
    window.addEventListener("blur", cancel);
    document.addEventListener("visibilitychange", cancel);
  }

  switch (document.body.dataset.demo) {
    case "garage": garage(); break;
    case "nine": nine(); break;
    case "witch": witch(); break;
  }
})();
