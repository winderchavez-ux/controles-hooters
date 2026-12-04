// ==========================================
// CONFIGURACIONES Y DATOS
// ==========================================

const configsTemp = {
    cuartosFrios: { title: "Cuartos Fríos", equipments: [ { id: "CF_REF", name: "Refrigeración (Entre 0º y 4º)", min: 0, max: 4, area: "Cuartos Fríos" }, { id: "CF_CONG", name: "Congelación (Entre -10º y -18º)", min: -18, max: -10, area: "Cuartos Fríos" } ] },
    wingsBox: { title: "Wings Box & Papas", equipments: [ { id: "WB_REF", name: "Wing Box (Entre 0º y 4º)", min: 0, max: 4, area: "Wings Box" }, { id: "WB_CONG", name: "Congelador Freidora (< 0º)", min: -50, max: 0, area: "Wings Box" } ] },
    makeUp: { title: "Make Up / Base Chef", equipments: [ { id: "MK_BASE", name: "Base Cheff (Entre 0º y 4º)", min: 0, max: 4, area: "Cocina Línea" }, { id: "MK_UP", name: "Make Up (Entre 0º y 4º)", min: 0, max: 4, area: "Cocina Línea" } ] }
};

const chequeoData = {
    "bano_maria": { title: "Baño María", hasTemp: true, minReq: 60, maxReq: 63, alertFree: true, items: ["Salsa queso", "Hooters chili", "Salsa BBQ", "Salsa Miel Mostaza", "Copas 2 onz", "Tapas 2 onz", "3 Cucharas"] },
    "estacion_shake": { title: "Estación Shake", items: ["Salsa 3 millas", "Salsa 911", "Salsa Hot", "Salsa Medium", "Salsa Mild", "Salsa Daytona", "Chipotle Honey", "Parmesan Garlic", "Cajun", "Lemon Pepper", "Samuray", "1 Bowl para papas", "2 Bowls para Alas", "8 Cucharas de salsas"] },
    "congelador_papas": { title: "Congelador Papas", hasTemp: true, minReq: -50, maxReq: 0, items: ["Papas porcionadas", "Aros porcionado", "Dedos de queso", "Lots porcionados", "cascos"] },
    "makeup_arriba": { title: "Make-Up Arriba", items: ["Platos 50", "Platos 20", "Platos 10", "Plato Lengua", "Bandejas To Go Grande", "Bandejas To Go Chicas", "Copa 2 onz", "Tapa 2 onz", "Papel Parafinado"] },
    "makeup_medio": { title: "Make-Up Medio", hasTemp: true, minReq: 0, maxReq: 4, items: ["Lechuga Batavia", "Tomate Rodajas", "Tomate cubos", "Apio con hielo", "Zanahoria con hielo", "Cebolla rodajas", "Limon en cuartos", "Pepinos Cubos", "Mix de queso", "Queso Parmesano", "Crutones", "Lechuga Romana", "Lechuga Mix Crespa", "Espinaca", "Jalapeños", "Cole Slaw", "Guacamole", "Pico de gallo", "Nachos 180 gr", "Nachos 120 gr", "Pepinillo", "vinagreta de limon", "Queso crema", "Cebollín", "Tocineta picada", "salsa coctail", "Queso Azul", "soops sanitazer"] },
    "makeup_salsas": { title: "Make-Up Salsas", hasTemp: true, minReq: 0, maxReq: 4, items: ["Salsa Blue Cheese", "Ranch", "Miel Mostaza", "Marinara", "Salsa Caesar", "Salsa remoulade", "Salsa Tártara", "Vinagre Balsamico", "Aceite de Oliva", "Crutones"] },
    "panes": { title: "Panes", items: ["Pan Hamburguesa", "Pan Mini burger", "Pan Molde", "Pan Philly", "Galletas soda", "Sazonador papas"] },
    "wing_box": { title: "Wing Box", hasTemp: true, minReq: 0, maxReq: 4, items: ["Muslos Emp.", "Alitas Emp.", "Muslos Desnudos", "Alitas Desnudas", "Wrapped Wings", "Harina hooters"] },
    "nevera_mariscos": { title: "Nevera Mariscos", hasTemp: true, minReq: 0, maxReq: 4, items: ["Langostinos", "Pescado", "Boneless", "Tiras de pollo", "Harina hooters", "Batido mariscos", "Batido pollo"] },
    "freidora": { title: "Freidora", hasTemp: true, minReq: 160, maxReq: 180, items: ["Alas Temp", "Temp Mariscos", "8 canastas", "Pinzas", "Espumadora"] },
    "plancha": { title: "Plancha y Parrilla", hasTemp: true, minReq: 160, maxReq: 180, items: ["Sanitizar implementos", "Recipiente mantequilla", "3 Espatulas", "Bowl de vapor", "Pinzas", "Tetero con agua", "Raspador de parrilla"] },
    "base_chef": { title: "Nevera Base Chef", hasTemp: true, minReq: 0, maxReq: 4, items: ["Hamburguesa grande", "Hamburguesa Mini", "Philly porcionado", "Porcion de pork", "Pechugas", "Pollo desmechado DIP", "Cebolla", "Pimenton", "Champiñon", "Queso cheddar", "Queso doble crema", "Mix de quesos", "Tortillas"] },
    "limpieza": { title: "Revisión de Limpieza General", items: ["Pisos limpios", "Paredes correctas", "Nevera Make-up", "Nevera Base Chef", "Nevera WING BOX", "Nevera Mariscos", "Campana extractora", "Filtros Limpios", "Mesones sanitizados", "SHUT DE BASURAS vacío", "Aceite Filtrado", "Congelador papas", "CAMERINOS"] }
};

let currentUser = null; 
let hooters_temp_db = JSON.parse(localStorage.getItem('hooters_temp_db')) || [];
let hooters_line_db = JSON.parse(localStorage.getItem('hooters_line_db')) || [];

// ======================== LOGICA GENERAL ========================
document.getElementById('login-form').addEventListener('submit', function(e) {
    e.preventDefault();
    const user = document.getElementById('username').value.trim().toLowerCase();
    const pass = document.getElementById('password').value;
    let rol = null;
    if (user === 'admin' && pass === 'admin123') rol = 'admin';
    else if (user === 'cocina' && pass === 'cocina123') rol = 'cocina';
    if (!rol) { document.getElementById('login-error').style.display = 'block'; return; }
    startSession(rol === 'admin' ? 'Administrador' : 'Cocina', rol, false);
});

function getPersonal() { try { return JSON.parse(localStorage.getItem('hooters_personal')) || []; } catch (e) { return []; } }
function guardarPersona(n) {
    const l = getPersonal();
    if (!l.some(x => x.toLowerCase() === n.toLowerCase())) { l.push(n); l.sort(); localStorage.setItem('hooters_personal', JSON.stringify(l)); }
}
function cargarListaPersonal() {
    document.getElementById('lista-personal').innerHTML = getPersonal().map(n => '<option value="' + n.replace(/"/g, '') + '">').join('');
}

function startSession(displayName, role, listo) {
    currentUser = { name: displayName, role: role, listo: !!listo };
    sessionStorage.setItem('activeUser', JSON.stringify(currentUser));
    document.getElementById('login-view').style.display = 'none';
    document.getElementById('app-wrapper').style.display = 'block';
    document.getElementById('active-user-display').innerText = displayName + (role === 'admin' ? ' (Admin)' : '');
    document.getElementById('resp-main').value = listo ? displayName : ''; syncResp();
    document.getElementById('admin-panel-btn').style.display = (role==='admin') ? 'block' : 'none';
    if (listo) backToMain(); else openInicio();
}

function logout() {
    sessionStorage.removeItem('activeUser'); currentUser = null;
    document.getElementById('login-view').style.display = 'flex';
    document.getElementById('app-wrapper').style.display = 'none';
    hideAllViews();
}

window.onload = function() {
    const s = sessionStorage.getItem('activeUser');
    if (s) { const p = JSON.parse(s); startSession(p.name, p.role, p.listo); }
    renderChequeoAreas();
    cargarListaPersonal();
};


// ======================== RESPONSABLE + CIERRE CON FIRMAS ========================
let hooters_cierre_db = JSON.parse(localStorage.getItem('hooters_cierre_db')) || [];
function getResponsable() { const v = document.getElementById('resp-main').value.trim().replace(/\s+/g, ' '); return v || (currentUser ? currentUser.name : ''); }
const RESP_IDS = ['resp-main', 'responsable-input', 'chequeo-responsable'];
function nombreValido(n) { return n.split(' ').filter(w => w.length >= 2).length >= 2; }
function setResp(v) { RESP_IDS.forEach(id => { const e = document.getElementById(id); if (e && e.value !== v) e.value = v; }); respCambio(); }
function syncResp() { const v = getResponsable(); RESP_IDS.forEach(id => { const e = document.getElementById(id); if (e && e.value !== v) e.value = v; }); }
function openInicio() {
    hideAllViews(); document.getElementById('inicio-view').style.display = 'block';
    const n = document.getElementById('inicio-nombre'); n.value = (currentUser && currentUser.listo) ? currentUser.name : ''; n.focus();
}
function comenzarControles() {
    const n = document.getElementById('inicio-nombre').value.trim().replace(/\s+/g, ' ');
    if (!nombreValido(n)) return showToast('Escribe el nombre y apellido de quien realiza la toma para poder empezar.');
    guardarPersona(n);
    currentUser.name = n; currentUser.listo = true;
    sessionStorage.setItem('activeUser', JSON.stringify(currentUser));
    document.getElementById('resp-main').value = n; syncResp();
    document.getElementById('active-user-display').innerText = n + (currentUser.role === 'admin' ? ' (Admin)' : '');
    backToMain();
}
function respCambio() { if (currentUser) { currentUser.name = getResponsable(); sessionStorage.setItem('activeUser', JSON.stringify(currentUser)); } }

const firmas = {};
function iniciarFirma(id) {
    const cv = document.getElementById(id), ctx = cv.getContext('2d');
    firmas[id] = { dibujado: false }; limpiarFirma(id);
    ctx.lineWidth = 3; ctx.lineCap = 'round'; ctx.lineJoin = 'round'; ctx.strokeStyle = '#111';
    let dibujando = false;
    const pos = e => { const r = cv.getBoundingClientRect(); return { x: (e.clientX - r.left) * cv.width / r.width, y: (e.clientY - r.top) * cv.height / r.height }; };
    cv.onpointerdown = e => { dibujando = true; cv.setPointerCapture(e.pointerId); const p = pos(e); ctx.beginPath(); ctx.moveTo(p.x, p.y); ctx.lineTo(p.x + 0.1, p.y + 0.1); ctx.stroke(); firmas[id].dibujado = true; e.preventDefault(); };
    cv.onpointermove = e => { if (!dibujando) return; const p = pos(e); ctx.lineTo(p.x, p.y); ctx.stroke(); e.preventDefault(); };
    cv.onpointerup = cv.onpointercancel = () => { dibujando = false; };
}
function limpiarFirma(id) {
    const cv = document.getElementById(id), ctx = cv.getContext('2d');
    ctx.fillStyle = '#fff'; ctx.fillRect(0, 0, cv.width, cv.height);
    if (firmas[id]) firmas[id].dibujado = false;
}
function resumenDelDia() {
    const dia = getToDayString().slice(0, 10);
    const t = hooters_temp_db.filter(r => r.fechaFormateada.startsWith(dia));
    const l = hooters_line_db.filter(r => r.fechaFormateada.startsWith(dia));
    const alertas = t.filter(r => r.estado !== 'OK').length;
    const noCumple = l.reduce((n, r) => n + r.items.filter(i => i.status === 'NO').length + (r.temperaturaMal ? 1 : 0), 0);
    return { dia, temps: t.length, alertas, chequeos: l.length, noCumple };
}
function openCierre() {
    hideAllViews(); document.getElementById('cierre-view').style.display = 'block';
    const r = resumenDelDia();
    document.getElementById('cierre-resumen').innerHTML = `<b>Fecha:</b> ${r.dia}<br><b>Tomas de temperatura:</b> ${r.temps} (${r.alertas} fuera de rango)<br><b>Áreas de chequeo de línea:</b> ${r.chequeos} (${r.noCumple} ítems que no cumplen)`;
    document.getElementById('cierre-aux-nombre').innerText = getResponsable();
    iniciarFirma('sig-aux'); iniciarFirma('sig-ger');
    window.scrollTo(0, 0);
}
function confirmarCierre() {
    const r = resumenDelDia();
    if (r.temps + r.chequeos === 0) return showToast('Aún no hay controles registrados hoy. Haz las tomas antes de firmar.');
    if (!nombreValido(getResponsable())) return showToast('Escribe el nombre y apellido del auxiliar de cocina.');
    if (!firmas['sig-aux'].dibujado && !firmas['sig-ger'].dibujado) return showToast('Faltan las dos firmas: auxiliar de cocina y gerente. No se puede cerrar sin firmar.');
    if (!firmas['sig-aux'].dibujado) return showToast('Falta la firma del auxiliar de cocina. No se puede cerrar sin firmar.');
    if (!firmas['sig-ger'].dibujado) return showToast('Falta la firma del gerente. No se puede cerrar sin firmar.');
    hooters_cierre_db.push({
        fechaFormateada: getToDayString().replace('T', ' '), responsable: getResponsable(), gerente: '',
        firmaAux: document.getElementById('sig-aux').toDataURL('image/png'), firmaGer: document.getElementById('sig-ger').toDataURL('image/png'),
        resumen: r
    });
    localStorage.setItem('hooters_cierre_db', JSON.stringify(hooters_cierre_db));
    document.getElementById('modal-icon').className = 'fa-solid fa-circle-check';
    document.getElementById('modal-icon').style.color = 'var(--success)';
    document.getElementById('modal-title').innerText = '¡Controles finalizados!';
    document.getElementById('modal-desc').innerText = 'Cierre firmado por ' + getResponsable() + ' (auxiliar de cocina) y el gerente.';
    const b = document.getElementById('modal-action-btn');
    b.innerHTML = 'Volver al inicio <i class="fa-solid fa-house"></i>';
    b.onclick = () => { document.getElementById('success-modal').style.display = 'none'; backToMain(); };
    document.getElementById('success-modal').style.display = 'flex';
}
function getToDayString() {
    const n = new Date(); n.setMinutes(n.getMinutes() - n.getTimezoneOffset());
    return n.toISOString().slice(0, 16);
}

function showToast(message) {
    const toast = document.getElementById("toast-notification");
    toast.innerHTML = `<i class="fa-solid fa-bell"></i> ` + message;
    toast.className = "toast show";
    setTimeout(() => { toast.className = toast.className.replace("show", ""); }, 5000);
}

function hideAllViews() {
    ['main-view', 'temperaturas-menu', 'form-view', 'chequeo-menu', 'chequeo-form-view', 'report-menu-view', 'report-view', 'cierre-view', 'inicio-view'].forEach(id => {
        const el = document.getElementById(id); if (el) el.style.display = 'none';
    });
}
function backToMain() { hideAllViews(); document.getElementById('main-view').style.display = 'block'; }
function openModule(mod) {
    hideAllViews();
    if(mod==='temperaturas') document.getElementById('temperaturas-menu').style.display = 'block';
    if(mod==='chequeoLinea') document.getElementById('chequeo-menu').style.display = 'block';
}
function openReportMenu() { hideAllViews(); document.getElementById('report-menu-view').style.display = 'block'; }

// ======================== MÓDULO 1: TEMPERATURAS ========================
let currentTempConfigKey = null;
let currentTempConfig = null;

function openForm(type, indexVal = 0) {
    hideAllViews(); document.getElementById('form-view').style.display = 'block';
    currentTempConfigKey = type;
    currentTempConfig = configsTemp[type];
    document.getElementById('form-title').innerText = currentTempConfig.title;
    
    const select = document.getElementById('equipo-select'); select.innerHTML = '';
    currentTempConfig.equipments.forEach(eq => {
        const opt = document.createElement('option'); opt.value = eq.id; opt.innerText = eq.name; select.appendChild(opt);
    });
    select.selectedIndex = indexVal;

    document.getElementById('fecha-input').value = getToDayString();
    syncResp();
    document.getElementById('temp-input').value = '';
    
    const obsInput = document.getElementById('obs-input');
    obsInput.value = '';
    obsInput.removeAttribute('required');
    document.getElementById('alert-box').style.display = 'none';
    document.getElementById('gerente-input').value = '';
    document.getElementById('gerente-group').style.display = 'none';
    document.getElementById('gerente-input').removeAttribute('required');
}

function checkTempAlert() {
    const tempInput = document.getElementById('temp-input').value;
    const eqId = document.getElementById('equipo-select').value;
    const alertBox = document.getElementById('alert-box');
    const obsInput = document.getElementById('obs-input');
    
    if(tempInput === '' || !currentTempConfig) {
        alertBox.style.display = 'none'; obsInput.removeAttribute('required');
        document.getElementById('gerente-group').style.display = 'none';
        document.getElementById('gerente-input').removeAttribute('required');
        return;
    }

    const temp = parseFloat(tempInput);
    const eq = currentTempConfig.equipments.find(e => e.id === eqId);

    const gGroup = document.getElementById('gerente-group');
    const gInput = document.getElementById('gerente-input');
    if (temp < eq.min || temp > eq.max) {
        alertBox.className = 'alert-box alert-danger';
        alertBox.innerHTML = `<strong><i class="fa-solid fa-triangle-exclamation"></i> NO CUMPLE: ${eq.name} está en ${temp} °C y el rango es ${eq.min} a ${eq.max} °C.</strong><br>Escribe qué acción tomaste y a qué gerente le avisaste. Es obligatorio para guardar.`;
        alertBox.style.display = 'block';
        obsInput.setAttribute('required', 'true');
        obsInput.placeholder = "Obligatorio: ¿Qué acción tomaste? (Ej: se ajustó el termostato, se trasladó el producto, se llamó a mantenimiento)";
        gGroup.style.display = 'block'; gInput.setAttribute('required', 'true');
    } else {
        alertBox.className = 'alert-box alert-success';
        alertBox.innerHTML = `<i class="fa-solid fa-check"></i> Temperatura Óptima.`;
        alertBox.style.display = 'block';
        obsInput.removeAttribute('required');
        obsInput.placeholder = "Opcional: Escribe alguna novedad si la hay...";
        gGroup.style.display = 'none'; gInput.removeAttribute('required'); gInput.value = '';
    }
}

document.getElementById('temp-input').addEventListener('input', checkTempAlert);
document.getElementById('equipo-select').addEventListener('change', checkTempAlert);

document.getElementById('temp-form').addEventListener('submit', function(e) {
    e.preventDefault();
    if (!nombreValido(getResponsable())) return showToast('Escribe el nombre y apellido de quien realiza la toma.');
    const fechaSoloDia = document.getElementById('fecha-input').value.split("T")[0];
    const select = document.getElementById('equipo-select');
    const eq = currentTempConfig.equipments.find(e => e.id === select.value);
    const tomaNum = parseInt(document.getElementById('toma-select').value);
    const currentIndex = select.selectedIndex;
    
    const hasToma = (num) => hooters_temp_db.some(r => r.equipo === eq.name && r.toma === ("Toma "+num) && r.fechaFormateada.startsWith(fechaSoloDia));
    if (tomaNum === 2 && !hasToma(1)) return showToast("Bloqueado: ¡Es obligatorio registrar primero la Toma 1 del día para este equipo!");
    if (tomaNum === 3 && !hasToma(2)) return showToast("Bloqueado: ¡Registra la Toma 2 primero!");

    const temp = document.getElementById('temp-input').value;
    const estado = (parseFloat(temp) >= eq.min && parseFloat(temp) <= eq.max) ? "OK" : "ALERTA ROJA";
    
    const rawObs = document.getElementById('obs-input').value.trim();
    const cleanObs = rawObs === '' ? 'Ok' : rawObs;

    guardarPersona(getResponsable());
    hooters_temp_db.push({ fechaFormateada: document.getElementById('fecha-input').value.replace("T", " "), usuario: getResponsable(), equipo: eq.name, area: eq.area, toma: "Toma " + tomaNum, temp: temp, rango: eq.min + " a " + eq.max, estado: estado, observaciones: cleanObs, gerente: estado === "ALERTA ROJA" ? document.getElementById('gerente-input').value.trim() : "" });
    localStorage.setItem('hooters_temp_db', JSON.stringify(hooters_temp_db));
    
    // UI Modal Success + Auto Next Equipment within Area
    const btnModal = document.getElementById('modal-action-btn');
    
    if (currentIndex < currentTempConfig.equipments.length - 1) {
        let nextEq = currentTempConfig.equipments[currentIndex + 1];
        btnModal.innerHTML = `Siguiente Equipo (${nextEq.name}) <i class="fa-solid fa-arrow-right"></i>`;
        btnModal.onclick = () => { document.getElementById('success-modal').style.display='none'; openForm(currentTempConfigKey, currentIndex + 1); };
    } else {
        let keys = Object.keys(configsTemp);
        let nextAreaIdx = keys.indexOf(currentTempConfigKey) + 1;
        let nextAreaKey = (nextAreaIdx < keys.length) ? keys[nextAreaIdx] : null;

        if (nextAreaKey) {
            btnModal.innerHTML = `Siguiente Área (${configsTemp[nextAreaKey].title}) <i class="fa-solid fa-arrow-right"></i>`;
            btnModal.onclick = () => { document.getElementById('success-modal').style.display='none'; openForm(nextAreaKey, 0); };
        } else {
            btnModal.innerHTML = `Terminar y firmar <i class="fa-solid fa-signature"></i>`;
            btnModal.onclick = () => { document.getElementById('success-modal').style.display='none'; openCierre(); };
        }
    }
    
    if (estado === "ALERTA ROJA") {
        document.getElementById('modal-icon').className = "fa-solid fa-triangle-exclamation";
        document.getElementById('modal-icon').style.color = "var(--danger)";
        document.getElementById('modal-title').innerText = "¡Novedad Guardada!";
        document.getElementById('modal-desc').innerText = "La acción correctiva fue registrada en el Panel Administrativo obligatoriamente.";
    } else {
        document.getElementById('modal-icon').className = "fa-solid fa-check-circle";
        document.getElementById('modal-icon').style.color = "var(--success)";
        document.getElementById('modal-title').innerText = "¡Completado!";
        document.getElementById('modal-desc').innerText = "Equipo registrado perfectamente.";
    }
    document.getElementById('success-modal').style.display = 'flex';
});

// ======================== MÓDULO 2: CHEQUEO DE LÍNEA (DINÁMICO + AUTO-NEXT) ========================
let currentAreaKey = null;

function renderChequeoAreas() {
    const list = document.getElementById('lista-areas-chequeo');
    for (const key in chequeoData) {
        let title = chequeoData[key].title;
        let cant = chequeoData[key].items.length;
        list.innerHTML += `<div class="action-card" onclick="openChequeo('${key}')" id="card-${key}">
            <div class="card-icon" style="background: rgba(255, 255, 255, 0.1); color: #fff;"><i class="fa-solid fa-clipboard-list"></i></div>
            <div class="card-info"><h3>${title}</h3><p>${cant} ítems a revisar</p></div>
        </div>`;
    }
}

function openChequeo(areaKey) {
    hideAllViews(); document.getElementById('chequeo-form-view').style.display = 'block';
    currentAreaKey = areaKey;
    let data = chequeoData[areaKey];
    
    document.getElementById('chequeo-area-title').innerText = "Área: " + data.title;
    syncResp();
    
    if(!document.getElementById('chequeo-fecha-input').value) {
        document.getElementById('chequeo-fecha-input').value = getToDayString();
    }
    
    const container = document.getElementById('line-items-container');
    container.innerHTML = `<label class="na-area"><input type="checkbox" id="area-na" onchange="toggleAreaNA(this.checked)"> Esta área NO APLICA en esta tienda</label>`;
    
    if (data.hasTemp) {
        container.innerHTML += `<div class="checklist-item" style="border-color: var(--primary-color);">
            <div style="font-size:0.9rem; color:var(--primary-color);">Control de Temperatura del Área (${data.minReq}º a ${data.maxReq}º)</div>
            <input type="number" step="0.1" id="chequeo-temp-val" placeholder="Temp. Registrada" required oninput="updateChequeoNovedad()" style="padding: 10px; border-radius: 8px; border: 1px solid var(--primary-color); background:transparent; color:white;">
            <div class="obs-container" id="temp-obs-cont" style="display:none; margin-top:8px;">
                <div style="color:var(--danger); font-size:0.85rem; margin-bottom:4px;"><i class="fa-solid fa-triangle-exclamation"></i> NO CUMPLE el rango. ¿Qué acción tomaste?</div>
                <textarea id="temp-obs-text" rows="2" placeholder="Obligatorio: acción correctiva de la temperatura..."></textarea>
            </div>
            </div>`;
    }
    document.getElementById('chequeo-gerente').value = '';
    updateChequeoNovedad();

    data.items.forEach((itemText, index) => {
        container.innerHTML += `
            <div class="checklist-item">
                <div class="checklist-row">
                    <span class="item-name">${itemText}</span>
                    <div class="toggle-group">
                        <button type="button" class="toggle-btn btn-yes" onclick="setToggle(${index}, true, this)">SÍ</button>
                        <button type="button" class="toggle-btn btn-no" onclick="setToggle(${index}, false, this)">NO</button>
                        <button type="button" class="toggle-btn btn-na" onclick="setToggle(${index}, 'NA', this)">N/A</button>
                        <input type="hidden" id="check-val-${index}" required>
                    </div>
                </div>
                <div class="obs-container" id="obs-cont-${index}">
                    <textarea id="obs-text-${index}" rows="2" placeholder="Acción correctiva o novedad..."></textarea>
                </div>
            </div>`;
    });
}

function toggleAreaNA(marcado) {
    const data = chequeoData[currentAreaKey]; if (!data) return;
    if (!marcado) { openChequeo(currentAreaKey); return; }
    document.querySelectorAll('#line-items-container .checklist-item').forEach(el => { el.style.display = 'none'; });
    const t = document.getElementById('chequeo-temp-val');
    if (t) { t.value = ''; t.removeAttribute('required'); }
    for (let i = 0; i < data.items.length; i++) {
        document.getElementById('check-val-' + i).value = 'NA';
        document.getElementById('obs-cont-' + i).classList.remove('show');
        const ot = document.getElementById('obs-text-' + i); ot.removeAttribute('required'); ot.value = '';
    }
    updateChequeoNovedad();
}

function updateChequeoNovedad() {
    const data = chequeoData[currentAreaKey]; if (!data) return;
    let tempMal = false;
    const tIn = document.getElementById('chequeo-temp-val');
    if (data.hasTemp && tIn && tIn.value !== '' && !data.alertFree) {
        const t = parseFloat(tIn.value);
        tempMal = (t < data.minReq || t > data.maxReq);
    }
    const tc = document.getElementById('temp-obs-cont'), tt = document.getElementById('temp-obs-text');
    if (tc) { tc.style.display = tempMal ? 'block' : 'none'; tempMal ? tt.setAttribute('required','true') : (tt.removeAttribute('required'), tt.value=''); }
    let hayNo = false;
    for (let i = 0; i < data.items.length; i++) { const v = document.getElementById(`check-val-${i}`); if (v && v.value === 'NO') hayNo = true; }
    const g = document.getElementById('chequeo-gerente');
    document.getElementById('chequeo-gerente-group').style.display = (tempMal || hayNo) ? 'block' : 'none';
    (tempMal || hayNo) ? g.setAttribute('required','true') : (g.removeAttribute('required'), g.value='');
}

function setToggle(index, valor, btnItem) {
    let parent = btnItem.parentElement;
    parent.querySelector('.btn-yes').classList.remove('active');
    parent.querySelector('.btn-no').classList.remove('active');
    parent.querySelector('.btn-na').classList.remove('active');
    btnItem.classList.add('active');
    const esNo = (valor === false);
    document.getElementById(`check-val-${index}`).value = (valor === 'NA') ? "NA" : (valor ? "SI" : "NO");

    let obsCont = document.getElementById(`obs-cont-${index}`);
    let obsInput = document.getElementById(`obs-text-${index}`);
    if (esNo) {
        obsCont.classList.add('show');
        obsInput.setAttribute('required', 'true');
    } else {
        obsCont.classList.remove('show');
        obsInput.removeAttribute('required');
        obsInput.value = "";
    }
    updateChequeoNovedad();
}
document.getElementById('checklist-form').addEventListener('submit', function(e) {
    e.preventDefault();
    if (!nombreValido(getResponsable())) return showToast('Escribe el nombre y apellido de quien realiza el chequeo.');
    let data = chequeoData[currentAreaKey];
    
    const areaNA = !!(document.getElementById('area-na') && document.getElementById('area-na').checked);
    let tempValue = null;
    let tempSano = true;
    if (data.hasTemp && !areaNA) {
        tempValue = parseFloat(document.getElementById('chequeo-temp-val').value);
        if (tempValue < data.minReq || tempValue > data.maxReq) {
            if(!data.alertFree) tempSano = false; 
        }
    }

    let recordItems = []; let hasNovedades = false;
    for (let i = 0; i < data.items.length; i++) {
        let val = document.getElementById(`check-val-${i}`).value;
        if(val === "") return showToast("Debes marcar SÍ, NO o N/A en todos los ítems de " + data.title);
        if (val === "NO") hasNovedades = true;
        recordItems.push({ item: data.items[i], status: val, observacion: document.getElementById(`obs-text-${i}`).value });
    }

    const registroLine = {
        fechaFormateada: document.getElementById('chequeo-fecha-input').value.replace("T", " "),
        usuario: getResponsable(), area: data.title, areaKey: currentAreaKey,
        turno: document.getElementById('chequeo-turno-select').value,
        temperaturaInfo: data.hasTemp ? (areaNA ? 'N/A' : `${tempValue}º`) : "-", areaNoAplica: areaNA,
        temperaturaMal: !tempSano, tieneNovedades: hasNovedades,
        rangoTemp: data.hasTemp ? `${data.minReq}º a ${data.maxReq}º` : "",
        accionTemp: !tempSano ? document.getElementById('temp-obs-text').value.trim() : "",
        gerente: (hasNovedades || !tempSano) ? document.getElementById('chequeo-gerente').value.trim() : "",
        items: recordItems
    };

    guardarPersona(registroLine.usuario);
    hooters_line_db.push(registroLine);
    localStorage.setItem('hooters_line_db', JSON.stringify(hooters_line_db));
    
    let keys = Object.keys(chequeoData);
    let nextIdx = keys.indexOf(currentAreaKey) + 1;
    let nextAreaKey = (nextIdx < keys.length) ? keys[nextIdx] : null;

    let isRedAlert = (hasNovedades || !tempSano);
    if (isRedAlert) {
        document.getElementById('modal-icon').className = "fa-solid fa-triangle-exclamation";
        document.getElementById('modal-icon').style.color = "var(--danger)";
        document.getElementById('modal-title').innerText = "Faltantes Guardados";
        document.getElementById('modal-desc').innerText = "Marcaste novedades en esta área. Ya quedaron registradas.";
    } else {
        document.getElementById('modal-icon').className = "fa-solid fa-check-circle";
        document.getElementById('modal-icon').style.color = "var(--success)";
        document.getElementById('modal-title').innerText = "¡Área Completa!";
        document.getElementById('modal-desc').innerText = "Sin novedades en " + data.title;
    }
    
    const btnModal = document.getElementById('modal-action-btn');
    if (nextAreaKey) {
        btnModal.innerHTML = `Siguiente Área (${chequeoData[nextAreaKey].title}) <i class="fa-solid fa-arrow-right"></i>`;
        btnModal.onclick = () => { document.getElementById('success-modal').style.display='none'; openChequeo(nextAreaKey); };
    } else {
        btnModal.innerText = "Terminar y firmar";
        btnModal.onclick = () => { document.getElementById('success-modal').style.display='none'; openCierre(); };
    }
    document.getElementById('success-modal').style.display = 'flex';
});

// ======================== INFORMES (GRILLA TABLAR ESTILO EXCEL) ========================
let currentReportType = 'informe';
function cargarHtml2pdf(cb) {
    if (window.html2pdf) return cb();
    const s = document.createElement('script');
    s.src = 'https://cdnjs.cloudflare.com/ajax/libs/html2pdf.js/0.10.1/html2pdf.bundle.min.js';
    s.onload = cb;
    s.onerror = () => showToast('No se pudo preparar el PDF. Revisa la conexión a internet e intenta de nuevo.');
    document.head.appendChild(s);
}
function downloadReportPDF() { cargarHtml2pdf(generarPDF); }
function generarPDF() {
    const el = document.getElementById('print-area');
    const hoy = getToDayString().slice(0, 10);
    const wrap = document.createElement('div');
    wrap.style.cssText = 'background:#fff;color:#000;padding:10px;font-family:Arial,sans-serif;';
    wrap.innerHTML = `<div style="display:flex;align-items:center;gap:14px;border-bottom:3px solid #F36E21;padding-bottom:8px;margin-bottom:10px;">
        <img src="logo.png" style="height:56px;"><div><div style="font-size:18px;font-weight:bold;color:#772800;">Programa de Controles Hooters Colombia</div>
        <div style="font-size:12px;color:#444;">Periodo: ${periodoTexto()} - Generado el ${hoy} por ${currentUser ? currentUser.name : ''}</div></div></div>` + el.innerHTML;
    // El tema oscuro pone texto blanco: forzar colores de impresión (texto negro sobre blanco)
    wrap.querySelectorAll('*').forEach(c => { if (c.tagName !== 'IMG' && c.tagName !== 'CANVAS') { c.style.color = '#000'; c.style.backgroundColor = 'transparent'; c.style.textShadow = 'none'; c.style.boxShadow = 'none'; } });
    wrap.querySelectorAll('h1,h2,h3').forEach(c => { c.style.color = '#772800'; });
    { const tt = wrap.firstElementChild && wrap.firstElementChild.querySelector('div > div'); if (tt) tt.style.color = '#772800'; }
    wrap.querySelectorAll('table').forEach(t => { t.style.cssText += 'width:100%;border-collapse:collapse;font-size:11px;'; });
    wrap.querySelectorAll('th,td').forEach(c => { c.style.border = '1px solid #999'; c.style.padding = '4px 6px'; c.style.textAlign = 'left'; });
    wrap.querySelectorAll('.rojo').forEach(c => { c.style.color = 'red'; c.style.fontWeight = 'bold'; });
    wrap.querySelectorAll('.verde').forEach(c => { c.style.color = 'green'; c.style.fontWeight = 'bold'; });
    wrap.querySelectorAll('th').forEach(c => { c.style.background = '#f2f2f2'; });
    html2pdf().set({
        margin: 8, filename: `Controles_Hooters_${currentReportType}_${periodoTexto().replace(/[^a-z0-9]+/gi, "-")}.pdf`,
        image: { type: 'jpeg', quality: 0.95 }, html2canvas: { scale: 2, useCORS: true },
        jsPDF: { unit: 'mm', format: 'a4', orientation: 'landscape' }, pagebreak: { mode: ['css', 'legacy'] }
    }).from(wrap).save();
}

// ---- Filtro de periodo de los informes (mes o rango de fechas) ----
function repRange() {
    const desde = document.getElementById('rep-desde').value, hasta = document.getElementById('rep-hasta').value;
    if (desde || hasta) return { desde: desde || '0000-00-00', hasta: hasta || '9999-99-99' };
    const mes = document.getElementById('rep-mes').value;
    if (mes) { const [y, m] = mes.split('-').map(Number); const ult = new Date(y, m, 0).getDate(); return { desde: mes + '-01', hasta: mes + '-' + String(ult).padStart(2, '0') }; }
    return { desde: '0000-00-00', hasta: '9999-99-99' };
}
function inPeriod(f) { const dia = f.slice(0, 10), r = repRange(); return dia >= r.desde && dia <= r.hasta; }
function periodoTexto() {
    const r = repRange();
    if (r.desde === '0000-00-00' && r.hasta === '9999-99-99') return 'Todos los registros';
    const meses = ['enero','febrero','marzo','abril','mayo','junio','julio','agosto','septiembre','octubre','noviembre','diciembre'];
    const desde = document.getElementById('rep-desde').value, hasta = document.getElementById('rep-hasta').value;
    if (!desde && !hasta) { const [y, m] = document.getElementById('rep-mes').value.split('-'); return meses[m - 1] + ' ' + y; }
    return 'del ' + (desde || 'inicio') + ' al ' + (hasta || 'hoy');
}
function repCambioMes() { document.getElementById('rep-desde').value = ''; document.getElementById('rep-hasta').value = ''; openReport(currentReportType); }
function repCambioRango() { openReport(currentReportType); }
document.getElementById('rep-mes').value = getToDayString().slice(0, 7);
function openReport(reportType) {
    openReportBase(reportType);
    if (reportType === 'cierres') return;
    const cont = document.getElementById('report-table-container');
    if (!cont.querySelector('table')) return;
    const tD = hooters_temp_db.filter(r => inPeriod(r.fechaFormateada)), lD = hooters_line_db.filter(r => inPeriod(r.fechaFormateada));
    const cD = hooters_cierre_db.filter(r => inPeriod(r.fechaFormateada));
    const nombres = [...new Set([...tD.map(r => r.usuario), ...lD.map(r => r.usuario)])].filter(Boolean);
    const esc = s => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;');
    const top = `<div style="border:2px solid #F36E21;border-radius:8px;padding:8px 12px;margin:6px 0 12px;color:#000;text-align:left;"><b>Responsable(s) de la toma:</b> ${nombres.length ? nombres.map(esc).join(', ') : '-'}<br><b>Periodo:</b> ${periodoTexto()}</div>`;
    let firmas = `<div style="margin-top:26px;color:#000;page-break-inside:avoid;"><h3 style="text-align:left;color:#772800;">FIRMAS DE CIERRE</h3>`;
    if (cD.length === 0) firmas += `<p style="text-align:left;color:#a00;">Sin cierres firmados en este periodo.</p>`;
    cD.forEach(c => { firmas += `<table style="margin:8px 0;"><tr><td style="width:50%;text-align:center;"><img src="${c.firmaAux}" style="height:60px;"><br><b>${esc(c.responsable)}</b><br>Auxiliar de cocina (toma)</td><td style="width:50%;text-align:center;"><img src="${c.firmaGer}" style="height:60px;"><br><b>Gerente</b>${c.gerente ? '<br>' + esc(c.gerente) : ''}</td></tr><tr><td colspan="2" style="font-size:10px;">Cierre: ${c.fechaFormateada}</td></tr></table>`; });
    cont.insertAdjacentHTML('afterbegin', top);
    cont.insertAdjacentHTML('beforeend', firmas + '</div>');
}

function openReportBase(reportType) {
    currentReportType = reportType;
    const tempData = hooters_temp_db.filter(r => inPeriod(r.fechaFormateada));
    const lineData = hooters_line_db.filter(r => inPeriod(r.fechaFormateada));
    document.getElementById('rep-periodo-label').innerText = 'Periodo: ' + periodoTexto();
    hideAllViews(); document.getElementById('report-view').style.display = 'block';
    const container = document.getElementById('report-table-container');

    if (reportType === 'temperaturas') {
        container.innerHTML = `<h2 style="color:#F36E21;text-align:center;">INFORME DE TEMPERATURAS</h2>`;
        if (tempData.length === 0) { container.innerHTML += "<p style='color:black;text-align:center;'>No hay registros.</p>"; return; }
        
        let html = `<table><thead><tr><th>Fecha / Turno</th><th>Responsable</th><th>Área/Equipo</th><th>Temp (°C)</th><th>Estado</th><th>Acción / Observaciones</th><th>Gerente informado</th></tr></thead><tbody>`;
        [...tempData].reverse().forEach(reg => {
            let color = (reg.estado === "ALERTA ROJA") ? "rojo" : "verde";
            html += `<tr><td>${reg.fechaFormateada}<br>${reg.toma}</td><td>${reg.usuario}</td><td><b>${reg.area}</b><br>${reg.equipo}</td><td class="`+color+`">${reg.temp} °C</td><td class="`+color+`">${reg.estado === "OK" ? "OK" : "NO CUMPLE"}</td><td>${reg.observaciones}</td><td>${reg.gerente || "-"}</td></tr>`;
        });
        container.innerHTML += html + `</tbody></table>`;

    } else if (reportType === 'cierres') {
        const cierreData = hooters_cierre_db.filter(r => inPeriod(r.fechaFormateada));
        let html = `<h2 style="color:#F36E21;text-align:center;">CIERRES FIRMADOS</h2>`;
        if (cierreData.length === 0) { container.innerHTML = html + "<p style='color:black;text-align:center;'>No hay cierres firmados en este periodo.</p>"; return; }
        html += `<table><thead><tr><th>Fecha</th><th>Auxiliar de cocina (toma)</th><th>Firma auxiliar</th><th>Firma gerente</th><th>Resumen</th></tr></thead><tbody>`;
        [...cierreData].reverse().forEach(c => {
            html += `<tr><td>${c.fechaFormateada}</td><td>${c.responsable}</td><td><img src="${c.firmaAux}" style="height:50px;"></td><td><img src="${c.firmaGer}" style="height:50px;"></td><td>Temperaturas: ${c.resumen.temps} (${c.resumen.alertas} fuera de rango)<br>Chequeos: ${c.resumen.chequeos} (${c.resumen.noCumple} no cumplen)</td></tr>`;
        });
        container.innerHTML = html + `</tbody></table>`;

    } else if (reportType === 'novedades') {
        const filas = [];
        tempData.filter(r => r.estado !== "OK").forEach(r => filas.push({
            f: r.fechaFormateada, area: r.area + " - " + r.equipo, que: `Temperatura ${r.temp} °C (rango ${r.rango || "-"} °C)`,
            accion: r.observaciones, ger: r.gerente, quien: r.usuario }));
        lineData.forEach(r => {
            if (r.temperaturaMal) filas.push({ f: r.fechaFormateada, area: r.area + " (" + r.turno + ")", que: `Temperatura ${r.temperaturaInfo} (rango ${r.rangoTemp})`, accion: r.accionTemp, ger: r.gerente, quien: r.usuario });
            r.items.filter(i => i.status === "NO").forEach(i => filas.push({ f: r.fechaFormateada, area: r.area + " (" + r.turno + ")", que: "No cumple: " + i.item, accion: i.observacion, ger: r.gerente, quien: r.usuario }));
        });
        filas.sort((a, b) => b.f.localeCompare(a.f));
        let html = `<h2 style="color:#F36E21;text-align:center;">INFORME DE NOVEDADES</h2>`;
        if (filas.length === 0) { container.innerHTML = html + "<p style='color:black;text-align:center;'>Sin novedades registradas. Todo cumple.</p>"; return; }
        html += `<p style="color:black;text-align:center;">Total de novedades: <b>${filas.length}</b></p><table><thead><tr><th>Fecha</th><th>Área</th><th>Qué no cumplió</th><th>Acción tomada</th><th>Gerente informado</th><th>Responsable</th></tr></thead><tbody>`;
        filas.forEach(x => { html += `<tr><td>${x.f}</td><td>${x.area}</td><td class="rojo">${x.que}</td><td>${x.accion || "-"}</td><td>${x.ger || "-"}</td><td>${x.quien}</td></tr>`; });
        container.innerHTML = html + `</tbody></table>`;

    } else if (reportType === 'chequeo') {
        if (lineData.length === 0) { container.innerHTML = "<p style='color:black;text-align:center;'>No hay registros de chequeo aún.</p>"; return; }
        
        let grouped = {};
        lineData.forEach(r => {
            let dia = r.fechaFormateada.split(" ")[0]; 
            if(!grouped[dia]) grouped[dia] = [];
            grouped[dia].push(r);
        });

        let htmlFull = "";
        
        for (let dia in grouped) {
            htmlFull += `<div style="page-break-before: always; color:black; margin-bottom: 40px;">
                <h2 style="color: black; text-align: center; margin-bottom: 10px;">CHEQUEO DE LÍNEA HOOTERS - FECHA: ${dia}</h2>
                <table style="width:100%; border-collapse: collapse; font-size: 11px;">
            `;

            for (let arKey in chequeoData) {
                let areaObj = chequeoData[arKey];
                let recAM = grouped[dia].find(r => r.areaKey === arKey && r.turno === 'AM');
                let recPM = grouped[dia].find(r => r.areaKey === arKey && r.turno === 'PM');
                
                let tempAM = recAM ? recAM.temperaturaInfo : "-";
                let tempPM = recPM ? recPM.temperaturaInfo : "-";
                
                htmlFull += `<tr style="background-color:#F36E21; color:white; font-size:12px;">
                    <th colspan="2" style="padding:4px;">${areaObj.title.toUpperCase()}</th>
                    <th style="width:50px; text-align:center; padding:4px;">AM</th>
                    <th style="width:50px; text-align:center; padding:4px;">PM</th>
                    <th style="padding:4px;">OBSERVACIONES / FALTANTES</th>
                </tr>`;

                if(areaObj.hasTemp) {
                    htmlFull += `<tr style="background:#f9f9f9;">
                        <td colspan="2" style="font-weight:bold;">Control de Temperatura</td>
                        <td style="text-align:center; font-weight:bold;">${tempAM}</td>
                        <td style="text-align:center; font-weight:bold;">${tempPM}</td><td style="color:red; font-size:10px;">${recAM && recAM.accionTemp ? '[AM] Temp: ' + recAM.accionTemp + ' ' : ''}${recPM && recPM.accionTemp ? '[PM] Temp: ' + recPM.accionTemp : ''}</td>
                    </tr>`;
                }

                areaObj.items.forEach(itemName => {
                    let stAM = "", stPM = "", obsAcc = "";
                    if(recAM) {
                        let it = recAM.items.find(i => i.item === itemName);
                        if(it) { stAM = it.status === 'NA' ? 'N/A' : ((it.status==='SI') ? 'SI' : 'NO'); if(it.status==='NO') obsAcc += `[AM] ${it.observacion}${recAM.gerente ? ' (Gerente: ' + recAM.gerente + ')' : ''} `; }
                    }
                    if(recPM) {
                        let it = recPM.items.find(i => i.item === itemName);
                        if(it) { stPM = it.status === 'NA' ? 'N/A' : ((it.status==='SI') ? 'SI' : 'NO'); if(it.status==='NO') obsAcc += `[PM] ${it.observacion}${recPM.gerente ? ' (Gerente: ' + recPM.gerente + ')' : ''} `; }
                    }

                    htmlFull += `<tr>
                        <td colspan="2">${itemName}</td>
                        <td style="text-align:center; color:${stAM==='SI'?'green':(stAM==='NO'?'red':'black')}"><b>${stAM}</b></td>
                        <td style="text-align:center; color:${stPM==='SI'?'green':(stPM==='NO'?'red':'black')}"><b>${stPM}</b></td>
                        <td style="color:red; font-size:10px;">${obsAcc}</td>
                    </tr>`;
                });
            }
            htmlFull += `</table></div>`;
        }
        container.innerHTML = htmlFull;
    }
}

function togglePass() {
    const p = document.getElementById('password'), ic = document.getElementById('toggle-pass-icon');
    const ver = p.type === 'password';
    p.type = ver ? 'text' : 'password';
    ic.className = ver ? 'fa-solid fa-eye-slash' : 'fa-solid fa-eye';
}
