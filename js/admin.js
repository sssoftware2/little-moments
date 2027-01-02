
/*************************************************
 * LITTLE MOMENTS - ADMIN DASHBOARD
 *************************************************/

let adminCurrentTab = "Messages";

function initializeAdminDashboard() {

  const adminSection = document.getElementById("adminSection");

  if (!adminSection || currentRole !== "admin" || !currentToken) {
    return;
  }

  let workspace = document.getElementById("adminWorkspace");

  if (!workspace) {
    workspace = document.createElement("div");
    workspace.id = "adminWorkspace";
    adminSection.appendChild(workspace);
  }

  workspace.innerHTML = `
    <div class="admin-tabs">
      <button type="button" data-tab="Messages">Messages</button>
      <button type="button" data-tab="Gallery">Photos</button>
      <button type="button" data-tab="Videos">Videos</button>
      <button type="button" data-tab="Settings">Settings</button>
      <button type="button" data-tab="Users">Login Account</button>
    </div>

    <div id="adminPanel" class="admin-panel"></div>
  `;

  workspace.querySelectorAll("[data-tab]").forEach(function(button) {
    button.addEventListener("click", function() {
      openAdminTab(button.dataset.tab);
    });
  });

  openAdminTab("Messages");
}

/*************** OPEN ADMIN TAB ****************/

function openAdminTab(tab) {

  adminCurrentTab = tab;

  const panel = document.getElementById("adminPanel");

  if (!panel) return;

  let formHTML = "";

  if (tab === "Messages") {
    formHTML = `
      <h3>Manage Messages</h3>

      <form id="adminForm">
        <input name="title" placeholder="Message Title" required>
        <textarea name="message" placeholder="Write your romantic message" required></textarea>
        <button type="submit">Save Message</button>
      </form>
    `;
  }

  else if (tab === "Gallery") {
    formHTML = `
      <h3>Manage Photos</h3>

      <form id="adminForm">
        <input name="imageUrl" type="url" placeholder="Image HTTPS URL" required>
        <input name="caption" placeholder="Photo Caption">
        <button type="submit">Save Photo</button>
      </form>
    `;
  }

  else if (tab === "Videos") {
    formHTML = `
      <h3>Manage Videos</h3>

      <form id="adminForm">
        <input name="videoUrl" type="url" placeholder="Video HTTPS URL" required>
        <input name="title" placeholder="Video Title">
        <button type="submit">Save Video</button>
      </form>
    `;
  }

  else if (tab === "Settings") {
    formHTML = `
      <h3>Surprise Settings</h3>

      <form id="adminForm">
        <input name="recipientName" placeholder="Recipient Name">
        <input name="senderName" placeholder="Sender Name">
        <textarea name="message" placeholder="Main New Year Message"></textarea>
        <input name="musicUrl" type="url" placeholder="Background Music HTTPS URL">

        <button type="submit">Save Settings</button>
      </form>
    `;
  }

  else if (tab === "Users") {
    formHTML = `
      <h3>Girlfriend Login Account</h3>

      <form id="adminForm">
        <input name="userId" placeholder="Girlfriend User ID" required>
        <input name="password" type="password" placeholder="New Password">
        
        <select name="status" required>
          <option value="active">Active</option>
          <option value="inactive">Inactive</option>
        </select>

        <button type="submit">Update Account</button>
      </form>
    `;
  }

  panel.innerHTML = `
    ${formHTML}
    <div id="adminMessage"></div>
    <hr>
    <h3>Saved Records</h3>
    <div id="adminRecords">Loading...</div>
  `;

  connectAdminForm();

  loadAdminRecords(tab);
}


/*************** CONNECT FORM ****************/


function connectAdminForm() {

  const form = document.getElementById("adminForm");

  if (!form) return;

  form.addEventListener("submit", function(event) {

    event.preventDefault();

    if (!currentToken || currentRole !== "admin") {
      showAdminMessage("Please login again.", true);
      return;
    }

    const formData = Object.fromEntries(
      new FormData(form).entries()
    );

    let serverFunction;

    switch (adminCurrentTab) {

      case "Messages":
        serverFunction = "adminSaveMessage";
        break;

      case "Gallery":
        serverFunction = "adminSaveGalleryItem";
        break;

      case "Videos":
        serverFunction = "adminSaveVideo";
        break;

      case "Settings":
        serverFunction = "adminSaveSettings";
        break;

      case "Users":
        serverFunction = "adminUpdateUser";
        break;

      default:
        return;
    }

    const submitButton = form.querySelector(
      'button[type="submit"]'
    );

    submitButton.disabled = true;
    submitButton.textContent = "Saving...";

    const runner = google.script.run

      .withSuccessHandler(function(response) {

        submitButton.disabled = false;
        submitButton.textContent =
          adminCurrentTab === "Users"
            ? "Update Account"
            : adminCurrentTab === "Gallery"
              ? "Save Photo"
              : adminCurrentTab === "Videos"
                ? "Save Video"
                : adminCurrentTab === "Settings"
                  ? "Save Settings"
                  : "Save Message";

        if (response && response.success) {

          showAdminMessage(
            response.message || "Saved successfully."
          );

          form.reset();

          loadAdminRecords(adminCurrentTab);

        } else {

          showAdminMessage(
            (response && response.message) ||
            "Something went wrong.",
            true
          );

        }

      })

      .withFailureHandler(function(error) {

        submitButton.disabled = false;
        submitButton.textContent = "Try Again";

        showAdminMessage(
          (error && error.message) || "Server error.",
          true
        );

      });

    runner[serverFunction](currentToken, formData);

  });

}



/*************** LOAD RECORDS ****************/



function loadAdminRecords(type) {

  const container = document.getElementById("adminRecords");

  if (!container) return;

  container.textContent = "Loading records...";

  google.script.run

    .withSuccessHandler(function(response) {

      if (!response || !response.success) {

        container.textContent =
          (response && response.message) ||
          "Unable to load records.";

        return;
      }

      renderAdminRecords(response.records || [], type);

    })

    .withFailureHandler(function(error) {

      container.textContent =
        (error && error.message) ||
        "Loading failed.";

    })

    .adminGetRecords(currentToken, type);

}




/*************** DISPLAY RECORDS ****************/


function renderAdminRecords(records, type) {

  const container = document.getElementById("adminRecords");

  if (!container) return;

  container.replaceChildren();

  if (!Array.isArray(records) || records.length === 0) {
    const emptyMessage = document.createElement("p");
    emptyMessage.textContent = "No records available.";
    container.appendChild(emptyMessage);
    return;
  }

  const idFields = {
    Messages: "messageId",
    Gallery: "imageId",
    Videos: "videoId"
  };

  const list = document.createElement("div");
  list.className = "admin-record-list";

  records.forEach(function(record) {

    const item = document.createElement("div");
    item.className = "admin-record";

    const title = document.createElement("strong");
    title.textContent =
      record.title ||
      record.userId ||
      record.settingKey ||
      record.caption ||
      "Saved Record";

    const description = document.createElement("p");
    description.textContent =
      record.message ||
      record.imageUrl ||
      record.videoUrl ||
      record.settingValue ||
      record.status ||
      "";

    item.appendChild(title);
    item.appendChild(description);

    if (idFields[type]) {

      const idField = idFields[type];

      const deleteButton = document.createElement("button");
      deleteButton.type = "button";
      deleteButton.textContent = "Delete";

      deleteButton.addEventListener("click", function() {
        deleteAdminRecord(type, record[idField]);
      });

      item.appendChild(deleteButton);
    }

    list.appendChild(item);

  });

  container.appendChild(list);
}



/*************** DELETE RECORD ****************/


function deleteAdminRecord(type, recordId) {

  if (!currentToken || currentRole !== "admin") {
    showAdminMessage("Please login again.", true);
    return;
  }

  if (!confirm("Are you sure you want to delete this record?")) {
    return;
  }

  const idFields = {
    Messages: "messageId",
    Gallery: "imageId",
    Videos: "videoId"
  };

  const idField = idFields[type];

  if (!idField || !recordId) return;

  const record = {};
  record[idField] = recordId;

  google.script.run

    .withSuccessHandler(function(response) {

      if (response && response.success) {

        showAdminMessage(
          response.message || "Record deleted successfully."
        );

        loadAdminRecords(type);

      } else {

        showAdminMessage(
          (response && response.message) || "Delete failed.",
          true
        );

      }

    })

    .withFailureHandler(function(error) {

      showAdminMessage(
        (error && error.message) || "Delete failed.",
        true
      );

    })

    .adminDeleteRecord(currentToken, type, record);

}


/*************** ADMIN MESSAGE ****************/

function showAdminMessage(message, isError) {

  const element = document.getElementById("adminMessage");

  if (!element) return;

  element.textContent = message;

  element.style.color = isError ? "red" : "green";

}


/*************** HTML SAFETY ****************/

function escapeAdminHTML(value) {

  return String(value == null ? "" : value)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#039;");

}
