function createHomeCard() {
  return buildGumroadCard(null, false);
}

function createContextualCard(e) {
  const messageId = e.gmail.messageId;
  const message = GmailApp.getMessageById(messageId);
  const from = message.getFrom();
  
  // Extract email address from "Name <email@domain.com>" or just "email@domain.com"
  const emailMatch = from.match(/<([^>]+)>/) || from.match(/([a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,})/);
  const senderEmail = emailMatch ? emailMatch[1] : from;
  
  return buildGumroadCard(senderEmail, false);
}

/**
 * Main UI Builder
 * @param {string} email The email to display/search
 * @param {boolean} shouldFetch Whether to actually call the API
 */
function buildGumroadCard(email, shouldFetch) {
  const card = CardService.newCardBuilder();
  card.setHeader(CardService.newCardHeader().setTitle("Gumroad Lookup"));

  // --- Search Section ---
  const searchSection = CardService.newCardSection()
    .addWidget(CardService.newTextInput()
      .setFieldName("manual_email")
      .setTitle("Customer Email")
      .setValue(email || ""));

  const searchAction = CardService.newAction().setFunctionName("handleManualSearch");
  searchSection.addWidget(CardService.newTextButton()
    .setText("Search Gumroad")
    .setOnClickAction(searchAction));
  
  card.addSection(searchSection);

  // --- Results Section ---
  if (shouldFetch && email) {
    const resultsSection = CardService.newCardSection().setHeader("Results for: " + email);
    
    try {
      const sales = Gumroad.getSalesByEmail(email);

      if (sales.length === 0) {
        resultsSection.addWidget(CardService.newTextParagraph().setText("No Gumroad sales found."));
      } else {
        sales.forEach(sale => {
          resultsSection.addWidget(CardService.newKeyValue()
            .setTopLabel("Product")
            .setContent(sale.product_name)
            .setBottomLabel(sale.formatted_total_price + " (" + (sale.daystamp || "").trim() + ")"));
          
          resultsSection.addWidget(CardService.newKeyValue()
            .setTopLabel("License Key")
            .setContent(sale.license_key || "No license key")
            .setMultiline(true));
        });
      }
    } catch (error) {
      resultsSection.addWidget(CardService.newTextParagraph().setText("⚠️ Error: " + error.message));
    }
    
    card.addSection(resultsSection);
  } else if (!shouldFetch && email) {
    card.addSection(CardService.newCardSection()
      .addWidget(CardService.newTextParagraph().setText("Click Search to fetch details for " + email)));
  }

  return card.build();
}

/**
 * Handle Manual Search Button
 */
function handleManualSearch(e) {
  const email = e.formInput.manual_email;
  const card = buildGumroadCard(email, true);
  
  return CardService.newActionResponseBuilder()
    .setNavigation(CardService.newNavigation().updateCard(card))
    .build();
}
