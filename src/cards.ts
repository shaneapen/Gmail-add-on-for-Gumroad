function createHomeCard() {
  return buildGumroadCard(null, false);
}

function createContextualCard(e) {
  const messageId = e.gmail.messageId;
  const message = GmailApp.getMessageById(messageId);
  const from = message.getFrom();
  
  const emailMatch = from.match(/<([^>]+)>/) || from.match(/([a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,})/);
  const senderEmail = emailMatch ? emailMatch[1] : from;
  
  return buildGumroadCard(senderEmail, false);
}

/**
 * Main UI Builder
 */
function buildGumroadCard(email, shouldFetch) {
  const card = CardService.newCardBuilder();
  card.setHeader(CardService.newCardHeader().setTitle("Gumroad Lookup"));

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

  if (shouldFetch && email) {
    const resultsSection = CardService.newCardSection().setHeader("Results for: " + email);
    
    try {
      const sales = Gumroad.getSalesByEmail(email);

      if (sales.length === 0) {
        resultsSection.addWidget(CardService.newTextParagraph().setText("No Gumroad sales found."));
      } else {
        sales.forEach(sale => {
          // 1. Product & Price Header
          resultsSection.addWidget(CardService.newKeyValue()
            .setTopLabel("Product")
            .setContent(sale.product_name)
            .setBottomLabel(sale.formatted_total_price + " (" + (sale.daystamp || "").trim() + ")")
            .setMultiline(true));
          
          // 2. Customer Details
          const customerName = sale.full_name || "N/A";
          const country = sale.country || "N/A";
          resultsSection.addWidget(CardService.newKeyValue()
            .setTopLabel("Customer / Country")
            .setContent(customerName + " (" + country + ")"));

          // 3. Payment Details
          let paymentMethod = "Other";
          if (sale.card && sale.card.type) {
            paymentMethod = "Card (" + sale.card.type + ")";
          } else if (sale.referrer === "paypal" || (sale.card && !sale.card.type)) {
            paymentMethod = "PayPal";
          }
          resultsSection.addWidget(CardService.newKeyValue()
            .setTopLabel("Paid Via")
            .setContent(paymentMethod));

          // 4. License Key
          resultsSection.addWidget(CardService.newKeyValue()
            .setTopLabel("License Key")
            .setContent(sale.license_key || "No license key")
            .setMultiline(true));
          
          resultsSection.addWidget(CardService.newDivider());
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
