// ============================================================================
// HAGO JP — GOOGLE APPS SCRIPT BACKEND (code.gs) — VERSI STABIL & ANTI-GAGAL
// ============================================================================
// CARA DEPLOY WAJIB:
// 1. Buka Google Sheets -> Extensions -> Apps Script.
// 2. Hapus semua kode lama, tempel SELURUH kode ini, lalu tekan Ctrl+S (Save).
// 3. Klik "Deploy" -> "Manage deployments" -> ikon pensil (Edit) -> Version: "New version" -> "Deploy".
//    (Jika belum pernah deploy: "Deploy" -> "New deployment" -> Type: "Web app"
//     -> Execute as: "Me" -> Who has access: "Anyone" -> "Deploy").
// 4. Salin "Web app URL" (/exec) ke Dashboard Admin -> tab "GAS & PWA Code" -> Simpan.
// ============================================================================

function getTargetSpreadsheet() {
  const props = PropertiesService.getScriptProperties();
  let ssId = props.getProperty('SPREADSHEET_ID');
  let ss = null;

  if (ssId) {
    try {
      ss = SpreadsheetApp.openById(ssId);
    } catch (_) {
      ss = null;
    }
  }

  if (!ss) {
    try {
      ss = SpreadsheetApp.getActiveSpreadsheet();
      if (ss) {
        props.setProperty('SPREADSHEET_ID', ss.getId());
      }
    } catch (_) {
      ss = null;
    }
  }

  if (!ss) {
    ss = SpreadsheetApp.create('HAGO_JP_Database');
    props.setProperty('SPREADSHEET_ID', ss.getId());
  }

  return ss;
}

function doGet(e) {
  try {
    const params = (e && e.parameter) || {};
    const action = params.action || 'getAll';

    if (action === 'ping') {
      const ss = getTargetSpreadsheet();
      return jsonResponse({
        success: true,
        status: 'connected',
        spreadsheetName: ss.getName(),
        spreadsheetUrl: ss.getUrl(),
        timestamp: new Date().toISOString()
      });
    }

    if (action === 'getProducts') {
      return jsonResponse({
        success: true,
        products: readSheetObjects('Products')
      });
    }

    if (action === 'getRequests') {
      return jsonResponse({
        success: true,
        requests: readSheetObjects('Requests')
      });
    }

    if (action === 'deleteProduct' && params.id) {
      deleteRowById('Products', params.id);
      return jsonResponse({ success: true, id: params.id });
    }

    if (action === 'getAll') {
      const configRaw = readKeyValue('Settings', 'config');
      const catsRaw = readKeyValue('Settings', 'categories');
      const adminRaw = readKeyValue('Settings', 'adminAccount');

      let parsedSettings = null;
      let parsedCategories = null;
      let parsedAdmin = null;

      try {
        parsedSettings = configRaw ? JSON.parse(configRaw) : null;
      } catch (_) {
        parsedSettings = null;
      }

      try {
        parsedCategories = catsRaw ? JSON.parse(catsRaw) : null;
      } catch (_) {
        parsedCategories = null;
      }

      try {
        parsedAdmin = adminRaw ? JSON.parse(adminRaw) : null;
      } catch (_) {
        parsedAdmin = null;
      }

      return jsonResponse({
        success: true,
        products: readSheetObjects('Products'),
        requests: readSheetObjects('Requests'),
        settings: parsedSettings,
        categories: parsedCategories,
        adminAccount: parsedAdmin,
        serverTime: new Date().toISOString()
      });
    }

    return jsonResponse({ success: true, message: 'HAGO JP GAS Endpoint Active' });
  } catch (err) {
    return jsonResponse({
      success: false,
      error: err && err.message ? err.message : String(err)
    });
  }
}

function doPost(e) {
  const lock = LockService.getScriptLock();
  try {
    lock.waitLock(20000);
    const rawContents = (e && e.postData && e.postData.contents) || '{}';
    const body = JSON.parse(rawContents);
    const action = body.action || '';

    if (action === 'uploadImage' && body.image) {
      const url = saveBase64ImageToDrive(
        body.image,
        body.name || 'hago_' + Date.now()
      );
      return jsonResponse({ success: true, url: url });
    }

    if ((action === 'addProduct' || action === 'updateProduct') && body.data) {
      const savedProduct = upsertObjectToSheet('Products', body.data);
      return jsonResponse({
        success: true,
        id: savedProduct.id,
        product: savedProduct
      });
    }

    if (action === 'syncAllProducts' && Array.isArray(body.products)) {
      const savedList = body.products.map(function (item) {
        return upsertObjectToSheet('Products', item);
      });
      return jsonResponse({
        success: true,
        count: savedList.length,
        products: savedList
      });
    }

    if (action === 'deleteProduct' && body.id) {
      deleteRowById('Products', body.id);
      return jsonResponse({ success: true, id: body.id });
    }

    if (action === 'addRequest' && body.data) {
      if (body.data.image && String(body.data.image).indexOf('data:image') === 0) {
        body.data.image = saveBase64ImageToDrive(
          body.data.image,
          'req_' + (body.data.id || Date.now())
        );
      }
      const savedReq = upsertObjectToSheet('Requests', body.data);
      return jsonResponse({
        success: true,
        id: savedReq.id,
        imageUrl: savedReq.image || ''
      });
    }

    if (action === 'saveCategories' && Array.isArray(body.categories)) {
      upsertKeyValue('Settings', 'categories', JSON.stringify(body.categories));
      return jsonResponse({ success: true });
    }

    if (action === 'updateAdminAccount' && body.account) {
      upsertKeyValue('Settings', 'adminAccount', JSON.stringify(body.account));
      return jsonResponse({ success: true });
    }

    if (action === 'saveSettings') {
      if (body.settings) {
        upsertKeyValue('Settings', 'config', JSON.stringify(body.settings));
      }
      if (Array.isArray(body.categories)) {
        upsertKeyValue('Settings', 'categories', JSON.stringify(body.categories));
      }
      if (Array.isArray(body.products)) {
        body.products.forEach(function (item) {
          upsertObjectToSheet('Products', item);
        });
      }
      return jsonResponse({ success: true });
    }

    return jsonResponse({ success: true, action: action });
  } catch (err) {
    return jsonResponse({
      success: false,
      error: err && err.message ? err.message : String(err)
    });
  } finally {
    try {
      lock.releaseLock();
    } catch (_) {}
  }
}

function getOrCreateSheet(name, headers) {
  const ss = getTargetSpreadsheet();
  let sheet = ss.getSheetByName(name);
  if (!sheet) {
    sheet = ss.insertSheet(name);
    if (headers && headers.length) {
      sheet.appendRow(headers);
    }
  }
  return sheet;
}

function readSheetObjects(name) {
  const sheet = getOrCreateSheet(name, ['id', 'json', 'updatedAt']);
  const values = sheet.getDataRange().getValues();
  if (values.length <= 1) return [];
  const results = [];
  for (let i = 1; i < values.length; i++) {
    const raw = values[i][1];
    if (!raw) continue;
    try {
      results.push(JSON.parse(raw));
    } catch (_) {
      results.push({ id: String(values[i][0]) });
    }
  }
  return results;
}

function upsertObjectToSheet(name, obj) {
  const sheet = getOrCreateSheet(name, ['id', 'json', 'updatedAt']);
  const copy = JSON.parse(JSON.stringify(obj || {}));
  const id = String(copy.id || Utilities.getUuid());
  copy.id = id;

  if (copy.image && String(copy.image).indexOf('data:image') === 0) {
    copy.image = saveBase64ImageToDrive(copy.image, id + '_main');
  }

  if (Array.isArray(copy.images)) {
    copy.images = copy.images.map(function (img, idx) {
      if (img && String(img).indexOf('data:image') === 0) {
        return saveBase64ImageToDrive(img, id + '_' + idx);
      }
      return img;
    });
    if (
      (!copy.image || String(copy.image).indexOf('data:image') === 0) &&
      copy.images.length > 0
    ) {
      copy.image = copy.images[0];
    }
  }

  let serialized = JSON.stringify(copy);
  if (serialized.length > 48000 && Array.isArray(copy.images) && copy.images.length > 1) {
    copy.images = [copy.images[0]];
    serialized = JSON.stringify(copy);
  }

  const values = sheet.getDataRange().getValues();
  for (let i = 1; i < values.length; i++) {
    if (String(values[i][0]) === id) {
      sheet.getRange(i + 1, 2, 1, 2).setValues([[serialized, new Date()]]);
      return copy;
    }
  }
  sheet.appendRow([id, serialized, new Date()]);
  return copy;
}

function saveBase64ImageToDrive(dataUrl, fileName) {
  try {
    const parts = String(dataUrl).split(',');
    if (parts.length < 2) return dataUrl;
    const mimeMatch = parts[0].match(/:(.*?);/);
    const mimeType = mimeMatch ? mimeMatch[1] : 'image/jpeg';
    const bytes = Utilities.base64Decode(parts[1]);
    const blob = Utilities.newBlob(bytes, mimeType, fileName + '.jpg');

    const folders = DriveApp.getFoldersByName('HAGO_JP_Uploads');
    const folder = folders.hasNext()
      ? folders.next()
      : DriveApp.createFolder('HAGO_JP_Uploads');
    const file = folder.createFile(blob);
    file.setSharing(DriveApp.Access.ANYONE_WITH_LINK, DriveApp.Permission.VIEW);
    return 'https://lh3.googleusercontent.com/d/' + file.getId() + '=w1200';
  } catch (e) {
    return dataUrl;
  }
}

function deleteRowById(name, id) {
  const sheet = getOrCreateSheet(name, ['id', 'json', 'updatedAt']);
  const values = sheet.getDataRange().getValues();
  for (let i = values.length - 1; i >= 1; i--) {
    if (String(values[i][0]) === String(id)) {
      sheet.deleteRow(i + 1);
    }
  }
}

function readKeyValue(name, key) {
  const sheet = getOrCreateSheet(name, ['key', 'value', 'updatedAt']);
  const values = sheet.getDataRange().getValues();
  for (let i = 1; i < values.length; i++) {
    if (String(values[i][0]) === String(key)) {
      return String(values[i][1] || '');
    }
  }
  return '';
}

function upsertKeyValue(name, key, val) {
  const sheet = getOrCreateSheet(name, ['key', 'value', 'updatedAt']);
  const values = sheet.getDataRange().getValues();
  for (let i = 1; i < values.length; i++) {
    if (String(values[i][0]) === String(key)) {
      sheet.getRange(i + 1, 2, 1, 2).setValues([[val, new Date()]]);
      return;
    }
  }
  sheet.appendRow([key, val, new Date()]);
}

function jsonResponse(payload) {
  return ContentService.createTextOutput(JSON.stringify(payload)).setMimeType(
    ContentService.MimeType.JSON
  );
}