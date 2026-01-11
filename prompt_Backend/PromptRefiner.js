async function extractTextFromPDF(file) {
  console.warn(
    "PDF uploaded, but text extraction is skipped due to Node 22 compatibility issues."
  );
  return "";
}


/**
 * Prompt blueprint
 */
function createPromptBlueprint() {
  return {
    product_intent: "",
    functional_requirements: [],
    technical_requirements: [],
    assumptions: [],
    missing_information: [],
    alert:false,
    multipleDomains:false
  };
}

/**
 * Product intent detection
 */
function product_intent(text, response) {
  count=0;
  if (text.includes("food")) {
    response.product_intent = "Food delivery application";
    count++;
  } if (text.includes("doctor") || text.includes("health")) {
    response.product_intent = "Healthcare appointment application";
        count++;
  }  if (text.includes("ecommerce") || text.includes("shop")) {
    response.product_intent = "E-commerce application";
        count++;
  }  if (text.includes("app") && count===0) {
    response.product_intent = "General application";
        count++;
  } 
    
  console.log("Count is "+count);
  if(count===0){
    response.product_intent = "Undefined product intent";
    return;
  }


  if (count>1){
    response.multipleDomains=true;
  }
}

/**
 * Functional requirements extraction
 */
function functional_requirements(text, response) {
  if (text.includes("login")) {
    response.functional_requirements.push(
      "User authentication and login functionality"
    );
  }

  if (text.includes("search")) {
    response.functional_requirements.push("Search functionality");
  }

  if (text.includes("payment") || text.includes("pay")) {
    response.functional_requirements.push(
      "Payment processing functionality"
    );
  }

  if (text.includes("booking")) {
    response.functional_requirements.push("Booking functionality");
  }
}

/**
 * Technical requirements extraction
 */
function technical_requirements(text, response) {
  if (text.includes("mobile")) {
    response.technical_requirements.push("Mobile application");
  }

  if (text.includes("web")) {
    response.technical_requirements.push("Web application");
  }

  if (text.includes("android")) {
    response.technical_requirements.push("Android platform");
  }

  if (text.includes("ios")) {
    response.technical_requirements.push("iOS platform");
  }
}

/**
 * Assumptions
 */
function assumptions(text, response) {
  if (!text.includes("admin")) {
    response.assumptions.push("Admin panel assumed");
  }

  if (!text.includes("notification")) {
    response.assumptions.push("Basic notification system assumed");
  }
}

/**
 * Missing information detection
 */
function missing_information(text, response) {
  if (!text.includes("login")) {
    response.missing_information.push(
      "Authentication requirement not specified"
    );
  }

  if (!text.includes("payment")) {
    response.missing_information.push(
      "Payment requirement not specified"
    );
  }

  if (
    !text.includes("mobile") &&
    !text.includes("web") &&
    !text.includes("android") &&
    !text.includes("ios")
  ) {
    response.missing_information.push(
      "Target platform not specified"
    );
  }
}

module.exports = {
  createPromptBlueprint,
  product_intent,
  functional_requirements,
  technical_requirements,
  assumptions,
  missing_information,
  extractTextFromPDF
};
