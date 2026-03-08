// UPDATE YOUR TOKEN HERE IN THE SCRIPT EDITOR
const GUMROAD_ACCESS_TOKEN = "YOUR_TOKEN_HERE";

const Gumroad = {
  API_BASE: "https://api.gumroad.com/v2",

  getSalesByEmail: function(email) {
    if (!GUMROAD_ACCESS_TOKEN || GUMROAD_ACCESS_TOKEN === "YOUR_TOKEN_HERE") {
      throw new Error("Gumroad Access Token not configured. Please update GUMROAD_ACCESS_TOKEN in gumroad.gs");
    }

    const url = this.API_BASE + "/sales?access_token=" + GUMROAD_ACCESS_TOKEN + "&email=" + encodeURIComponent(email);
    const options = {
      method: "get",
      muteHttpExceptions: true,
    };

    const response = UrlFetchApp.fetch(url, options);
    const responseCode = response.getResponseCode();
    const content = response.getContentText();

    if (responseCode !== 200) {
      throw new Error("Gumroad API Error (" + responseCode + "): " + content);
    }

    const data = JSON.parse(content);
    return data.sales || [];
  }
};
