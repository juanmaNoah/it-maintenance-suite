
const terminal = document.getElementById('terminal');
const btnDownload = document.getElementById('btn-download');

// Estado global para almacenar las líneas del reporte
let reportLogs = [];

// Helper para agregar líneas a la consola y al reporte
function printLine(text, type = 'normal') {
    const p = document.createElement('p');
    p.classList.add('term-line');
    
    // Agregar clase según el tipo (info, success, warning)
    if (type !== 'normal') {
        p.classList.add(type);
    }

    const timestamp = new Date().toLocaleTimeString('es-AR');
    const logMessage = `[${timestamp}] ${text}`;
    
    p.textContent = logMessage;
    terminal.appendChild(p);

    // Guardar para el reporte .txt
    reportLogs.push(logMessage);

    // Auto-scroll hacia abajo en la consola
    terminal.scrollTop = terminal.scrollHeight;
}

// Helper para pausar la ejecución (simulación de proceso)
const sleep = (ms) => new Promise(resolve => setTimeout(resolve, ms));

// Función principal para ejecutar los scripts
async function runScript(scriptType) {
    // Deshabilitar botones mientras corre una rutina
    toggleButtons(false);

    if (scriptType === 'cleanup') {
        await scriptCleanup();
    } else if (scriptType === 'network') {
        await scriptNetwork();
    } else if (scriptType === 'services') {
        await scriptServices();
    } else if (scriptType === 'fullMaint') {
        await scriptCleanup();
        await sleep(1000);
        await scriptNetwork();
        await sleep(1000);
        await scriptServices();
    }

    // Habilitar botón de descarga de reporte
    btnDownload.disabled = false;
    toggleButtons(true);
}

// 1. Script: Limpieza de Temporales
async function scriptCleanup() {
    printLine('=== INICIANDO RUTINA: LIMPIEZA DE SISTEMA ===', 'info');
    await sleep(600);

    printLine('Escaneando directorio %TEMP% del sistema...');
    await sleep(800);
    printLine('Archivos temporales detectados: 1,420 MB.');
    
    await sleep(700);
    printLine('Eliminando caché de navegadores (Chrome / Edge / Firefox)...');
    
    await sleep(900);
    printLine('Purgando Papelera de Reciclaje...');
    
    await sleep(600);
    printLine('[OK] Purga de temporales completada. Espacio liberado: 1.4 GB.', 'success');
}

// 2. Script: Diagnóstico de Red
async function scriptNetwork() {
    printLine('=== INICIANDO RUTINA: DIAGNÓSTICO DE RED ===', 'info');
    await sleep(600);

    printLine('Obteniendo configuración del adaptador (IPv4)...');
    await sleep(700);
    printLine('IP Asignada: 192.168.1.105 | Subnet: 255.255.255.0');

    await sleep(800);
    printLine('Enviando paquete ICMP Ping a Gateway predeterminado (192.168.1.1)...');
    await sleep(600);
    printLine('Respuesta desde 192.168.1.1: bytes=32 tiempo=2ms TTL=64', 'success');

    await sleep(700);
    printLine('Validando resolución de nombres de dominio (DNS: 8.8.8.8)...');
    await sleep(800);
    printLine('[OK] Conectividad WAN y DNS operando correctamente.', 'success');
}

// 3. Script: Reinicio de Servicios Críticos
async function scriptServices() {
    printLine('=== INICIANDO RUTINA: REINICIO DE SERVICIOS ===', 'info');
    await sleep(600);

    printLine('Deteniendo servicio: Spooler de Impresión (PrintSpooler)...');
    await sleep(900);
    printLine('Vaciando cola de documentos en %systemroot%\\System32\\Spool\\Printers...');

    await sleep(700);
    printLine('Reiniciando servicio: Cliente DNS (dnscache)...');
    await sleep(800);
    printLine('Iniciando servicio: Spooler de Impresión...');

    await sleep(600);
    printLine('[OK] Servicios restablecidos y respondiendo.', 'success');
}

// Función para descargar el reporte técnico en .txt
function downloadReport() {
    if (reportLogs.length === 0) return;

    const reportHeader = `====================================================
  REPORTE TÉCNICO DE MANTENIMIENTO PREVENTIVO
  Equipo: WORKSTATION-IT-01
  Técnico: Juan Manuel Galarza
  Fecha: ${new Date().toLocaleDateString('es-AR')} ${new Date().toLocaleTimeString('es-AR')}
====================================================\n\n`;

    const fullContent = reportHeader + reportLogs.join('\n');

    // Crear blob y enlace de descarga
    const blob = new Blob([fullContent], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    
    const a = document.createElement('a');
    a.href = url;
    a.download = `Reporte_Mantenimiento_${Date.now()}.txt`;
    document.body.appendChild(a);
    a.click();
    
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
}

// Función para limpiar consola
function clearTerminal() {
    terminal.innerHTML = '<p class="term-line info">[INIT] Consola reiniciada. Seleccione una rutina para comenzar...</p>';
    reportLogs = [];
    btnDownload.disabled = true;
}

// Deshabilitar / Habilitar botones durante ejecución
function toggleButtons(enable) {
    const buttons = document.querySelectorAll('.btn-action');
    buttons.forEach(btn => btn.disabled = !enable);
}