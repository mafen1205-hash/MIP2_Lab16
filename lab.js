"use strict";
function createBench(version) {
  let count = 12, serial = 0;
  const history = [];
  return {
    status: () => "Процесс: RUN\nВерсия: " + (version === "base" ? "1.4" : "1.5"),
    probe() {
      const id = "CHECK-" + String(++serial).padStart(2,"0");
      const ok = version === "base";
      if (ok) count++;
      history.push(id + (ok ? " INFO PROCESS_OK" : " ERROR FORMAT_MISMATCH"));
      return id + " · отправлена синтетическая запись\nДо/после: запросите журнал и счётчик.";
    },
    log: () => "Обработано записей: " + count + "\n" + (history.join("\n") || "Контрольных событий пока нет.")
  };
}
if (typeof module !== "undefined") module.exports = {createBench};
if (typeof document !== "undefined") {
 const get = id => document.getElementById(id);
 let bench = createBench(get("version").value);
 const show = text => { get("out").textContent = text; };
 function reset() { bench = createBench(get("version").value); show("Опыт сброшен. Снимите начальный журнал и счётчик."); }
 get("version").addEventListener("change", reset);
 get("reset").addEventListener("click", reset);
 for (const id of ["status","probe","log"]) get(id).addEventListener("click", () => show(bench[id]()));
}
