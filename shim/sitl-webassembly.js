// Ersatz für js/web/SITL-Webassembly.js: hält das vorkompilierte WASM-Modul aus der
// App heraus. Der SITL-Tab ist auf Android ausgeblendet; der Simulator läuft nie.
const unavailable = () => { throw new Error('SITL is not available on Android'); };

const SITLWebAssembly = {
  isRunning: () => false,
  start: unavailable,
  stop: () => {},
  reset: () => {},
  onPrint: () => SITLWebAssembly,
  onPrintErr: () => SITLWebAssembly,
  callCFunction: unavailable,
  getHeapU8: unavailable,
  getHeapU16: unavailable,
};

export default SITLWebAssembly;
