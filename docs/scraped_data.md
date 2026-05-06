# PowerTranz Developer Documentation

> Scraped from https://developer.powertranz.com/

---

## Table of Contents

- [The PowerTranz Developer Hub](#the-powertranz-developer-hub) — `/`
- [Changelog](#changelog) — `/changelog`
- [Welcome to Powertranz](#welcome-to-powertranz) — `/changelog/welcome-to-powertranz`
- [Integration Types](#integration-types) — `/docs`
- [3D Secure](#3d-secure) — `/docs/3ds`
- [3DS  Response Code](#3ds--response-code) — `/docs/3ds-authentication-response-code`
- [3DS Authentication Result](#3ds-authentication-result) — `/docs/3ds-authentication-result`
- [3DS Authentication Status](#3ds-authentication-status) — `/docs/3ds-authentication-status`
- [API Keys](#api-keys) — `/docs/api-keys`
- [Financial Authorization Result](#financial-authorization-result) — `/docs/authorization-result`
- [Cardholder and Billing Address Fields](#cardholder-and-billing-address-fields) — `/docs/billing-address`
- [Character Set](#character-set) — `/docs/character-set`
- [Contact Your Support Team](#contact-your-support-team) — `/docs/contacts`
- [CVV2 Reponse codes](#cvv2-reponse-codes) — `/docs/cvv2-reponse-codes`
- [3DS ECI value](#3ds-eci-value) — `/docs/eci-value`
- [FPI non 3DS](#fpi-non-3ds) — `/docs/ecom-non-3ds`
- [FAQs](#faqs) — `/docs/faqs`
- [FcDetails](#fcdetails) — `/docs/fcdetails`
- [FcResponseCode](#fcresponsecode) — `/docs/fcresponsecode`
- [FcScore](#fcscore) — `/docs/fcscore`
- [FPI 3DS](#fpi-3ds) — `/docs/fpi-3ds`
- [FPI calls](#fpi-calls) — `/docs/fpi-calls`
- [Fraud Check Result](#fraud-check-result) — `/docs/fraud-check-result`
- [Glossary](#glossary) — `/docs/glossary`
- [Integration Types](#integration-types) — `/docs/integration-types`
- [ISO8583 Response Codes](#iso8583-response-codes) — `/docs/iso8583-response-codes`
- [IsoResponseCode](#isoresponsecode) — `/docs/isoresponsecode`
- [Kount](#kount) — `/docs/kount`
- [Liability Shift for Financial Transactions](#liability-shift-for-financial-transactions) — `/docs/liability-shift`
- [Maintenance Notice](#maintenance-notice) — `/docs/maintenance-notice`
- [Merchant Managed Recurring Payments](#merchant-managed-recurring-payments) — `/docs/merchant-managed-recurring-payments`
- [Merchant Tokenization](#merchant-tokenization) — `/docs/merchant-tokenization`
- [Merchant Tokenization with Powertranz](#merchant-tokenization-with-powertranz) — `/docs/merchant-tokenization-with-powertranz`
- [NPA support in Powertranz](#npa-support-in-powertranz) — `/docs/npa-support-in-powertranz`
- [NPA Transaction](#npa-transaction) — `/docs/npa-transaction`
- [Persona Exclusion](#persona-exclusion) — `/docs/persona-exclusion`
- [Powertranz Managed Recurring Transactions](#powertranz-managed-recurring-transactions) — `/docs/powertranz-managed-recurring-transactions`
- [Analyze API response](#analyze-api-response) — `/docs/putting-all-together`
- [Recurring Notification Response Codes](#recurring-notification-response-codes) — `/docs/recurring-notification-response-codes`
- [Recurring Transactions](#recurring-transactions) — `/docs/recurring-transactions`
- [ResponseCode](#responsecode) — `/docs/responsecode`
- [Risk Assesment](#risk-assesment) — `/docs/risk-assesment`
- [Rules and Rulesets](#rules-and-rulesets) — `/docs/rules-and-rulesets`
- [Setup](#setup) — `/docs/setup`
- [SPI-3DS](#spi-3ds) — `/docs/spi-3ds-1`
- [SPI-3DS-Fraud Check](#spi-3ds-fraud-check) — `/docs/spi-3ds-fraud-check-1`
- [SPI-3DS-Fraud Check-HPP](#spi-3ds-fraud-check-hpp) — `/docs/spi-3ds-fraud-check-hpp-1`
- [SPI-3DS-HPP](#spi-3ds-hpp) — `/docs/spi-3ds-hpp-1`
- [SPI calls](#spi-calls) — `/docs/spi-calls`
- [SPI-Fraud Check](#spi-fraud-check) — `/docs/spi-fraud-check-1`
- [SPI-Fraud Check - Call Center](#spi-fraud-check---call-center) — `/docs/spi-fraud-check-call-center`
- [SPI-Fraud Check - No Data Collection](#spi-fraud-check---no-data-collection) — `/docs/spi-fraud-check-no-data-collection`
- [SPI-HPP](#spi-hpp) — `/docs/spi-hpp-1`
- [SPI-HPP-Fraud Check](#spi-hpp-fraud-check) — `/docs/spi-hpp-fraud-check`
- [SPI-3DS](#spi-3ds) — `/docs/spi-integration-1`
- [Test Cards and Cases](#test-cards-and-cases) — `/docs/test-cards-and-cases`
- [Transaction Review](#transaction-review) — `/docs/transaction-review`
- [Transaction Risk Assessment](#transaction-risk-assessment) — `/docs/transaction-risk-assessment`
- [Transaction Risk Analysis](#transaction-risk-analysis) — `/docs/transaction-risk-management`
- [User Management](#user-management) — `/docs/user-management`
- [VIP List](#vip-list) — `/docs/vip-list`
- [Recipes](#recipes) — `/recipes`
- [/3DS2/Authenticate](#3ds2authenticate) — `/reference`
- [/Alive](#alive) — `/reference/get_alive`
- [/Transactions/{transactionIdentifier}](#transactionstransactionidentifier) — `/reference/get_transactions-transactionidentifier`
- [/3DS2/Authenticate](#3ds2authenticate) — `/reference/post_3ds2-authenticate`
- [/Auth](#auth) — `/reference/post_auth`
- [/Capture](#capture) — `/reference/post_capture`
- [/Payment](#payment) — `/reference/post_payment`
- [/Refund](#refund) — `/reference/post_refund`
- [/RiskMgmt](#riskmgmt) — `/reference/post_riskmgmt`
- [/Sale](#sale) — `/reference/post_sale`
- [/spi/Auth](#spiauth) — `/reference/post_spi-auth`
- [/spi/Payment](#spipayment) — `/reference/post_spi-payment`
- [/spi/RiskMgmt](#spiriskmgmt) — `/reference/post_spi-riskmgmt`
- [/spi/Sale](#spisale) — `/reference/post_spi-sale`
- [/Void](#void) — `/reference/post_void`

---

## The PowerTranz Developer Hub

**URL:** https://developer.powertranz.com  
**Path:** `/`

Welcome to the PowerTranz developer hub. Here you will find comprehensive guides and documentation to help you start working with PowerTranz as quickly as possible.
Our integrations make it easy for merchants to process online payments.
We offer a variety of integrations to meet your specific needs.


---

## Changelog

**URL:** https://developer.powertranz.com/changelog  
**Path:** `/changelog`

Welcome to Powertranz
almost 3 years ago
Welcome to version 1.0 of the developer hub and documentation for Powertranz!


---

## Welcome to Powertranz

**URL:** https://developer.powertranz.com/changelog/welcome-to-powertranz  
**Path:** `/changelog/welcome-to-powertranz`

Welcome to version 1.0 of the developer hub and documentation for Powertranz!


---

## Integration Types

**URL:** https://developer.powertranz.com/docs  
**Path:** `/docs`

Powertranz supports two primary integration methods. The table below summarizes and compares SPI and FPI.
Type of     Integration
When it is suitable to use
SPI (Simple Payment Integration)
You can quickly integrate 3D Secure functionality to your checkout page by utilizing SPI.
SPI orchestrates all redirects and calls to necessary endpoints on your behalf and returns 3DS2 authentication results to your call back endpoint
To elaborate more, the successful response received to your first SPI request contains an HTML Form accompanied by JavaScript code that does the magic . You give control to SPI processing by injecting this code into an iFrame which resides within the cardholder's browser to initiate the subsequent steps.
This code populates hidden form fields with required data and then submits the form to other endpoints to continue the process.
All redirects happen in the background and interactions between cardholder browser will be managed by SPI.
If authentication is successful, you will receive the response on your application.
FPI (Full Payment Integration)
You have more control over user experience while performing 3DS2 authentication if you choose FPI as integration type.
You should collect required information from cardholder browser and submit it part of your request. Once you receive the response, you should call next endpoints based on FPI documentation and continue the process to finalize the authentication.
📘
Note !
The SPI integration is required for hosted payment page and Kount integration, regardless of whether it is 3DS or non-3DS. For non-3DS integration without hosted pages or Kount, the FPI non-3DS integration should be employed, as there is no need for browser redirections in these scenarios.

### Tables

| Type of     Integration | When it is suitable to use |
| --- | --- |
| SPI (Simple Payment Integration) | You can quickly integrate 3D Secure functionality to your checkout page by utilizing SPI.SPI orchestrates all redirects and calls to necessary endpoints on your behalf and returns 3DS2 authentication results to your call back endpointTo elaborate more, the successful response received to your first SPI request contains an HTML Form accompanied by JavaScript code that does the magic . You give control to SPI processing by injecting this code into an iFrame which resides within the cardholder's browser to initiate the subsequent steps.This code populates hidden form fields with required data and then submits the form to other endpoints to continue the process.All redirects happen in the background and interactions between cardholder browser will be managed by SPI.If authentication is successful, you will receive the response on your application. |
| FPI (Full Payment Integration) | You have more control over user experience while performing 3DS2 authentication if you choose FPI as integration type.You should collect required information from cardholder browser and submit it part of your request. Once you receive the response, you should call next endpoints based on FPI documentation and continue the process to finalize the authentication. |


---

## 3D Secure

**URL:** https://developer.powertranz.com/docs/3ds  
**Path:** `/docs/3ds`

What is 3DS ?
3D Secure, often referred to as "3DS," is a security protocol designed to enhance the security of online credit and debit card transactions. It was developed by major card networks like Visa, Mastercard, and others to provide an extra layer of protection against unauthorized use of cards during online transactions.
3DS gets its name from the fact that it is based on a three-domain model; each domain refers to one of the parties involved in the authentication process:
Acquirer Domain
: The bank or merchant to which money is being paid
Issuer Domain
: The cardholder’s issuing bank
Interoperability Domain
: The underlying systems that support 3DS
When a cardholder makes a transaction on a 3D Secure-enabled merchant website, they are redirected to their card issuer's authentication page. Here, they might be prompted to enter a password, a one-time SMS code, or use biometric verification methods like fingerprint or facial recognition. This extra step, orchestrated by payment networks, helps ensure that the person making the transaction is the legitimate cardholder.
3D Secure is designed to reduce the risk of fraud in card-not-present transactions, such as those made online. It helps protect both consumers and merchants by adding an additional level of verification before completing the transaction.
The current supported version of 3DS is 2.x


---

## 3DS  Response Code

**URL:** https://developer.powertranz.com/docs/3ds-authentication-response-code  
**Path:** `/docs/3ds-authentication-response-code`

(RiskManagement.ThreeDSecure.ResponseCode)


---

## 3DS Authentication Result

**URL:** https://developer.powertranz.com/docs/3ds-authentication-result  
**Path:** `/docs/3ds-authentication-result`

After the completion of the 3DS authentication process, Powertranz returns the authentication response to the merchant application.
The authentication response contains a nested object
"RiskManagement.ThreeDSecure"
that holds critical data related to the outcome of the 3DS authentication.
🚧
**You should be able to interpret important field values and decide whether to proceed with payment completion.
Example response :
JSON
{
"TransactionType": 1,
"Approved": false,
"TransactionIdentifier": "79d814e6-850f-46b8-96ac-143331b012ab",
"TotalAmount": 2.0,
"CurrencyCode": "978",
"CardBrand": "Visa",
"IsoResponseCode": "3D0",
"ResponseMessage": "3DS complete",
"RiskManagement": {
"ThreeDSecure": {
"Eci": "05",
"Cavv": "AJkBCQIGiIYplVGQaQaIAAAAAAA=",
"Xid": "fe22ebcf-1b4f-496d-a48e-452a7a0da62f",
"AuthenticationStatus": "Y",
"Token": "30z9cc0bp5lv7i4g9vrghabt9y8pg2j2r6rh9ntr4m7ruzd1ee-iseenw5eb",
"ProtocolVersion": "2.1.0",
"FingerprintIndicator": "Y",
"DsTransId": "01f1d622-5f32-41c0-a162-adb9f4e20c9c",
"ResponseCode": "3D0"
}
},
"ExternalIdentifier": "Your externalIdentifier here",
"OrderIdentifier": "Your OrderIdentifier here",
"SpiToken": "30z9cc0bp5lv7i4g9vrghabt9y8pg2j2r6rh9ntr4m7ruzd1ee-iseenw5eb"
}

### Code Examples

```
{
  "TransactionType": 1,
  "Approved": false,
  "TransactionIdentifier": "79d814e6-850f-46b8-96ac-143331b012ab",
  "TotalAmount": 2.0,
  "CurrencyCode": "978",
  "CardBrand": "Visa",
  "IsoResponseCode": "3D0",
  "ResponseMessage": "3DS complete",
  "RiskManagement": {
    "ThreeDSecure": {
      "Eci": "05",
      "Cavv": "AJkBCQIGiIYplVGQaQaIAAAAAAA=",
      "Xid": "fe22ebcf-1b4f-496d-a48e-452a7a0da62f",
      "AuthenticationStatus": "Y",
      "Token": "30z9cc0bp5lv7i4g9vrghabt9y8pg2j2r6rh9ntr4m7ruzd1ee-iseenw5eb",
      "ProtocolVersion": "2.1.0",
      "FingerprintIndicator": "Y",
      "DsTransId": "01f1d622-5f32-41c0-a162-adb9f4e20c9c",
      "ResponseCode": "3D0"
    }
  },
  "ExternalIdentifier": "Your externalIdentifier here",
  "OrderIdentifier": "Your OrderIdentifier here",
  "SpiToken": "30z9cc0bp5lv7i4g9vrghabt9y8pg2j2r6rh9ntr4m7ruzd1ee-iseenw5eb"
}
```

```
{
  "TransactionType": 1,
  "Approved": false,
  "TransactionIdentifier": "79d814e6-850f-46b8-96ac-143331b012ab",
  "TotalAmount": 2.0,
  "CurrencyCode": "978",
  "CardBrand": "Visa",
  "IsoResponseCode": "3D0",
  "ResponseMessage": "3DS complete",
  "RiskManagement": {
    "ThreeDSecure": {
      "Eci": "05",
      "Cavv": "AJkBCQIGiIYplVGQaQaIAAAAAAA=",
      "Xid": "fe22ebcf-1b4f-496d-a48e-452a7a0da62f",
      "AuthenticationStatus": "Y",
      "Token": "30z9cc0bp5lv7i4g9vrghabt9y8pg2j2r6rh9ntr4m7ruzd1ee-iseenw5eb",
      "ProtocolVersion": "2.1.0",
      "FingerprintIndicator": "Y",
      "DsTransId": "01f1d622-5f32-41c0-a162-adb9f4e20c9c",
      "ResponseCode": "3D0"
    }
  },
  "ExternalIdentifier": "Your externalIdentifier here",
  "OrderIdentifier": "Your OrderIdentifier here",
  "SpiToken": "30z9cc0bp5lv7i4g9vrghabt9y8pg2j2r6rh9ntr4m7ruzd1ee-iseenw5eb"
}
```


---

## 3DS Authentication Status

**URL:** https://developer.powertranz.com/docs/3ds-authentication-status  
**Path:** `/docs/3ds-authentication-status`

(RiskManagement.ThreeDSecure.AuthenticationStatus)


---

## API Keys

**URL:** https://developer.powertranz.com/docs/api-keys  
**Path:** `/docs/api-keys`

All requests to endpoints are HTTP POST requests over TLS with JSON payloads in the body. The HTTP header must include merchant authentication parameters (PowerTranzId and Password).
Header Name
Required
Notes
PowerTranz-PowerTranzPassword
✅
This is the merchant's unique
processing password.
PowerTranz-PowerTranzId
✅
Merchant identifier for the merchant's
account with PowerTranz.
Example: 99901066
PowerTranz-GatewayKey
❌
Additional token
*Do not include until the value is provided by
PowerTranz**
📘
Note
Please reach out to Powertranz support team to get your API keys.

### Tables

| Header Name | Required | Notes |
| --- | --- | --- |
| PowerTranz-PowerTranzPassword | ✅ | This is the merchant's uniqueprocessing password. |
| PowerTranz-PowerTranzId | ✅ | Merchant identifier for the merchant'saccount with PowerTranz.Example: 99901066 |
| PowerTranz-GatewayKey | ❌ | Additional token*Do not include until the value is provided byPowerTranz** |


---

## Financial Authorization Result

**URL:** https://developer.powertranz.com/docs/authorization-result  
**Path:** `/docs/authorization-result`

After examining the cardholder 3DS2 authentication and fraud check results, you can now make the decision to proceed with the financial transaction. Depending on your integration method, you can complete the payment by making a call to either
/api/spi/payment
or
/api/payment
and providing the required
spitoken
.
Powertranz will initiate a financial transaction request to the issuing bank and will return the obtained results to the merchant web application. the successful response will look like the sample below.
JSON
{
"TransactionType": 1,
"Approved": true,
"AuthorizationCode": "123456",
"TransactionIdentifier": "Your TransactionIdentifier from the payload should be reflected here",
"TotalAmount": 1.00,
"CurrencyCode": "840",
"RRN": "307522590956",
"CardBrand": "Visa",
"IsoResponseCode": "00",
"ResponseMessage": "Transaction is approved",
"PanToken": "1glhrirtqittv5cslkx5awmljha8cjrntjjnawagki4czpg9qap",
"OrderIdentifier": "Your order identifier from the payload should be reflected here"
}
Understanding the Differences Between Auth and Sale endpoints
Authorization
The authorization endpoint gets approval from the cardholder's bank to reserve the funds for the specified transaction amount on their card. Merchants can initiate an authorization request using the "/Auth" financial request endpoint. If the transaction is successful, a follow-up request to the "/Payment" endpoint is required. Finally, a call to the "/Capture" endpoint must be made to capture the funds. Without the final call to the "/Capture" endpoint, no funds will be settled and the hold on funds on the card will eventually expire.
Sale
The sale endpoint is similar to authorization but does not require an additional call to the capture endpoint. The sale process both authorizes and flags the transaction for capture when processed. This means that payment will be captured, and the cardholder will be billed after calling the "/Payment" endpoint. An additional call to the payment gateway is not required to compete the financial transaction.
Additional Endpoints to Manage Financial Transactions
Capture
Using the "/Capture" endpoint, merchants can finalize a preauthorized payment request. This allows the merchant's application to request the actual transfer of funds from the cardholder's account to the merchant's account (settlement) .
This gives the merchant flexibility in managing their payments. For example, they can choose to capture the funds immediately after authorization, or they can delay the capture until they are ready to fulfill the order or or when goods or services are ready to be provided.
Refund
When a merchant needs to issue a refund, they should make a request to "/Refund" endpoint. If the refund is approved, the funds are transferred from the merchant's account back to the customer's account.
Void
Before the payment is captured or settled, merchants may decide to cancel the transaction. in this case they can call "/Void" endpoint to cancel a financial message and release the hold on funds. In some scenarios, you maybe able to void a captured or settled transaction. Once a transaction has been voided, it is considered closed and no further modifications can be done.
📘
Good to Know !
Powertranz supports partial capture and refund, allowing you to, for instance, authorize $100 and then choose to capture only $40 . You cannot void a transaction partially.
🚧
Note !
Partial capture, partial refund and void after capture, are features that should be supported by acquiring banks.  please coordinate with Powertranz support team if you intend to leverage these features.

### Code Examples

```
{
  "TransactionType": 1,
  "Approved": true,
  "AuthorizationCode": "123456",
  "TransactionIdentifier": "Your TransactionIdentifier from the payload should be reflected here",
  "TotalAmount": 1.00,
  "CurrencyCode": "840",
  "RRN": "307522590956",
  "CardBrand": "Visa",
  "IsoResponseCode": "00",
  "ResponseMessage": "Transaction is approved",
  "PanToken": "1glhrirtqittv5cslkx5awmljha8cjrntjjnawagki4czpg9qap",
  "OrderIdentifier": "Your order identifier from the payload should be reflected here"
}
```

```
{
  "TransactionType": 1,
  "Approved": true,
  "AuthorizationCode": "123456",
  "TransactionIdentifier": "Your TransactionIdentifier from the payload should be reflected here",
  "TotalAmount": 1.00,
  "CurrencyCode": "840",
  "RRN": "307522590956",
  "CardBrand": "Visa",
  "IsoResponseCode": "00",
  "ResponseMessage": "Transaction is approved",
  "PanToken": "1glhrirtqittv5cslkx5awmljha8cjrntjjnawagki4czpg9qap",
  "OrderIdentifier": "Your order identifier from the payload should be reflected here"
}
```


---

## Cardholder and Billing Address Fields

**URL:** https://developer.powertranz.com/docs/billing-address  
**Path:** `/docs/billing-address`

❗️
Note !
The card associations have mandated the minimum following fields be included in a 3DS2 authentication request:
CardholderName
EmailAddress or PhoneNumber
IP
ScreenHeight
ScreenWidth
Including as many BillingAdress fields as possible, is recommended for a better chance of frictionless flow.
Please note the requirements for fields and accepted data as defined in the API Reference.
Some common issues are caused by:
Unsupported characters or exceeding fields lengths in Cardholder name or Billing Address fields
Not following ISO 3166 standards for country code and state requirements
Incorrectly formatted phone numbers
The ACS server (issuing bank’s authentication server) will decide on the frictionless versus challenge flow based on several factors and any information provided up front can assist in a smooth authentication flow and increase successful authentication and approval rates.
📘
Note !
Note that for 3DS2 the merchant name used in the authentication must match exactly the merchant name being used in the authorization. If a 3DS authentication only transaction is being performed and the authorization is being done separately, it is the merchant’s responsibility to ensure these values are being submitted correctly.


---

## Character Set

**URL:** https://developer.powertranz.com/docs/character-set  
**Path:** `/docs/character-set`

The EMV 3DS protocol uses the ISO 8859 common character set for allowed values. Authentication will fail if a 3DS authentication request parameter (such as cardholder name) is sent in an unsupported character set.


---

## Contact Your Support Team

**URL:** https://developer.powertranz.com/docs/contacts  
**Path:** `/docs/contacts`

You can contact our support team at
[email protected]


---

## CVV2 Reponse codes

**URL:** https://developer.powertranz.com/docs/cvv2-reponse-codes  
**Path:** `/docs/cvv2-reponse-codes`

While 3DS2 provides strong cardholder authentication and reduces the need for additional verification steps, the CVV2 response still serves as an added layer of security, especially for scenarios where 3DS2 is not applicable or not supported. Additionally, some transactions may not require 3DS2 authentication, and in those cases, CCV2 response can help mitigate potential fraud. Note that some acquirers mandate that CVV2 be included in all transaction requests.
Powertranz extracts the CVV2 verification result from the response message received from the issuing bank and returns it to merchants.
Code
Definition
M
Match
N
No match.
P
Not Processed
S
Should be on card but was not provided. (Visa only)
U
Issuer not participating or certified.

### Tables

| Code | Definition |
| --- | --- |
| M | Match |
| N | No match. |
| P | Not Processed |
| S | Should be on card but was not provided. (Visa only) |
| U | Issuer not participating or certified. |


---

## 3DS ECI value

**URL:** https://developer.powertranz.com/docs/eci-value  
**Path:** `/docs/eci-value`

(RiskManagement.ThreeDSecure.Eci)


---

## FPI non 3DS

**URL:** https://developer.powertranz.com/docs/ecom-non-3ds  
**Path:** `/docs/ecom-non-3ds`

1. Introduction
This document serves as a developer guide for integrating Powertranz payment processing into a merchant’s website. It outlines the integration method for non-3DS e-commerce transactions that does not use services that require any cardholder browser redirects.
If the merchant integration requires hosted payment pages (HPP), 3DS or Fraud Control, please refer to the SPI integration guides.
❗️
Notes!
Most banks require merchant integrations to use 3DS for added security. If you plan to process transactions without 3DS, please ensure your acquiring bank has approved this for your merchant account. If you’re unsure, please check with Powertranz Support before starting the integration.
Where to start?
The Powertranz gateway sends financial requests (authorization, sale, capture, refund, or void) to the payment networks for cardholder authorization.
A financial request is initiated using the Auth, Sale, Capture, Refund, or Void endpoints.
A tokenize-only request is initiated using the RiskMgmt API with the Tokenize flag enabled.
Endpoint
Description
Type
Method
Alive
Gateway status
Non-financial
GET
<API Root>/api/alive
Auth
Performs an authorization securing funds for later capture.
Financial
POST
<API Root>/api/auth
Sale
Performs an authorization with capture.
Financial
POST
<API Root>/api/sale
RiskMgmt
Non-financial transaction. Used to tokenize a card.
Non-financial
POST
<API Root>/api/RiskMgmt
Capture
Captures a previously authorized transaction.
Financial
POST
<API Root>/api/capture
Refund
Refunds a previously authorized transaction
Financial
POST
<API Root>/api/refund
Void
Voids an authorization.
Financial
POST
<API Root>/api/void
Steps
You can use a tool like Postman to call the endpoint with the body you created.
To initialize, we must send the POST request to the auth or to the sale endpoint.
📘
Note !
Make sure to include the
required headers
.
Here is an example of the body that you might use:
If using postman, the variable "{{$guid}}" generates a unique GUID.
JSON
{
"TransacctionIdentifier": "{{$guid}}",
"TotalAmount": 1.50,
"CurrencyCode": "840",
"ThreeDSecure": false,
"Source": {
"CardPan": "4012000000020071",
"CardCvv": "123",
"CardExpiration": "2911",
"CardholderName": "John Doe"
},
"OrderIdentifier": "{{$guid}}",
"BillingAddress": {
"FirstName": "John",
"LastName": "Smith",
"Line1": "1200 Whitewall Blvd.",
"Line2": "Unit 15",
"City": "Boston",
"State": "NY",
"PostalCode": "200341",
"CountryCode": "840",
"EmailAddress": "
[email protected]
",
"PhoneNumber": "211-345-6790"
}
}
Sample response:
JSON
{
"TransactionType": 1,
"Approved": true,
"AuthorizationCode": "123456",
"TransactionIdentifier": "Your GUID from the payload should b erefelcted here",
"TotalAmount": 1.50,
"CurrencyCode": "840",
"RRN": "223919793834",
"CardBrand": " Visa",
"IsoResponseCode": "00",
"ResponseMessage": "Transaction is approved",
"OrderIdentifier": "Your order identifier from the payload should be reflected here"
}
The " Approved" flag true and IsoResponseCode 00, as referenced
here
, lets us know that the Transaction is approved.
If an auth request was initiated, a capture is required as a follow-up transaction.
📘
Partial voids are not supported. Only partial captures are supported.
For certain acquirers a void is required after the partial capture to close the transaction. Please check with the support team for details on how to process partial captures.
💬 We're here to help!
If you get stuck,
shoot us an email
.

### Code Examples

```
{
    "TransacctionIdentifier": "{{$guid}}",
    "TotalAmount": 1.50,
    "CurrencyCode": "840",
    "ThreeDSecure": false,
    "Source": {
        "CardPan": "4012000000020071",
        "CardCvv": "123",
        "CardExpiration": "2911",
        "CardholderName": "John Doe"
    },
    "OrderIdentifier": "{{$guid}}",
    "BillingAddress": {
        "FirstName": "John",
        "LastName": "Smith",
        "Line1": "1200 Whitewall Blvd.",
        "Line2": "Unit 15",
        "City": "Boston",
        "State": "NY",
        "PostalCode": "200341",
        "CountryCode": "840",
        "EmailAddress": "[email protected]",
        "PhoneNumber": "211-345-6790"
    }
}
```

```
{
    "TransacctionIdentifier": "{{$guid}}",
    "TotalAmount": 1.50,
    "CurrencyCode": "840",
    "ThreeDSecure": false,
    "Source": {
        "CardPan": "4012000000020071",
        "CardCvv": "123",
        "CardExpiration": "2911",
        "CardholderName": "John Doe"
    },
    "OrderIdentifier": "{{$guid}}",
    "BillingAddress": {
        "FirstName": "John",
        "LastName": "Smith",
        "Line1": "1200 Whitewall Blvd.",
        "Line2": "Unit 15",
        "City": "Boston",
        "State": "NY",
        "PostalCode": "200341",
        "CountryCode": "840",
        "EmailAddress": "[email protected]",
        "PhoneNumber": "211-345-6790"
    }
}
```

```
{
  "TransactionType": 1,
  "Approved": true,
  "AuthorizationCode": "123456",
  "TransactionIdentifier": "Your GUID from the payload should b erefelcted here",
  "TotalAmount": 1.50,
  "CurrencyCode": "840",
  "RRN": "223919793834",
  "CardBrand": " Visa",
  "IsoResponseCode": "00",
  "ResponseMessage": "Transaction is approved",
  "OrderIdentifier": "Your order identifier from the payload should be reflected here"
}
```

```
{
  "TransactionType": 1,
  "Approved": true,
  "AuthorizationCode": "123456",
  "TransactionIdentifier": "Your GUID from the payload should b erefelcted here",
  "TotalAmount": 1.50,
  "CurrencyCode": "840",
  "RRN": "223919793834",
  "CardBrand": " Visa",
  "IsoResponseCode": "00",
  "ResponseMessage": "Transaction is approved",
  "OrderIdentifier": "Your order identifier from the payload should be reflected here"
}
```

### Tables

| Endpoint | Description | Type | Method |  |
| --- | --- | --- | --- | --- |
| Alive | Gateway status | Non-financial | GET | <API Root>/api/alive |
| Auth | Performs an authorization securing funds for later capture. | Financial | POST | <API Root>/api/auth |
| Sale | Performs an authorization with capture. | Financial | POST | <API Root>/api/sale |
| RiskMgmt | Non-financial transaction. Used to tokenize a card. | Non-financial | POST | <API Root>/api/RiskMgmt |
| Capture | Captures a previously authorized transaction. | Financial | POST | <API Root>/api/capture |
| Refund | Refunds a previously authorized transaction | Financial | POST | <API Root>/api/refund |
| Void | Voids an authorization. | Financial | POST | <API Root>/api/void |


---

## FAQs

**URL:** https://developer.powertranz.com/docs/faqs  
**Path:** `/docs/faqs`

What is this notification about?
The recent notification from the payment gateway outlines the introduction of a new security layer, scheduled for deployment in the coming month. While the message included technical details, it’s important to clarify that the notice does not imply that every client must make changes. Rather, it is a recommendation to validate that your current website integration (including any plugins or hosted payment modules) is already aligned with the updated security standards.
To support this, a dedicated test environment has been made available where the new security layer was implemented ahead of time. This gives merchants, developers, and hosting providers the opportunity to test their integration in advance and proactively identify any potential compatibility issues—before the changes go live in production.
We recommend coordinating with your technical contact (such as your web developer, IT team, or third-party provider) to complete this validation using the test platform.
How about if we are using a plugin?
It will depend on the plugin being used. Please reach out to your plugin Support Team to confirm.
What changes are required on my end?
The notification does not imply that changes are necessary. This is a routine security enhancement, similar to the regular updates we perform in the past. Every merchant differs in their technology and architecture. Suggested that you have someone familiar with your technology validate you are using up-to-date, supported security protocols.
The information provided states that integrations should utilize Java versions 1.8 or higher to ensure compatibility with the updated security protocols. Our current OpenJDK version is 17. Could you please specify whether the Java version requirement pertains to the Runtime Environment or the Development Kit?
OpenJDK 17 is newer than Java 8 so it would meet the compatibility requirement. It would apply to both the JRE and JDK.
We did not include any cipher settings, as there is no mention of adding ciphers in the provided documentation. Our question is: Could this lead to any issues with our integration after the security enhancements, due to the absence of specified ciphers?
We have implemented an additional new security layer to align with industry standards and PCI-DSS compliance.   Merchants' integrations vary in their technology and architecture, so we are asking/informing merchant to ensure they are using most up-to-date secure protocols and ciphers.  If there are any doubts, we also recommend testing to our staging environment with your staging credentials.
Do these security updates affect us IF we only use the hosted payment page?
This relates to any connection to our domains listed, whether it be through HPP, direct integration (Sale or Auth through your own hosted page) or calling our transaction modification calls (Captures, Refunds, Reversals etc).
Secure Ciphers - Is it necessary to remove weaker ciphers?
No, it is not strictly necessary to remove weaker ciphers from the system. A system can contain both secure and weaker ciphers in its cipher suite. However, it is the responsibility of the merchant´s application to ensure that only secure ciphers are used when establishing connections with Powertranz or Sentry domains.
Will the gateway actively scan for outdated ciphers and prevent transactions if they are still in use, or will transactions continue to work as long as the new, recommended ciphers are used?
No, the gateway does not actively scan for any ciphers, as long as your application uses the secure ciphers when connecting to our domains (Powertranz/Sentry).


---

## FcDetails

**URL:** https://developer.powertranz.com/docs/fcdetails  
**Path:** `/docs/fcdetails`

If a Kount assessment has been conducted successfully, the
FcDetails
object will provide additional transaction-related information. This data can also be found in the Kount portal.  Possible fields from FcDetails object are detailed in the table below.
Parameter Name
Req
Format
Length Max/Value
Description
FcDetails
C
Data
Data received directly from Kount.
Version
C
AN
4
Version of Kount
Mode
C
AN
1
Fixed value U
TransactionId
C
AN
12
Kount transaction ID number
MerchantId
C
N
Kount Merchant ID
SessionId
C
AN
32
Unique Session ID
OrderNumber
C
AN
32
Merchant’s Order Number
Auto
C
AN
1
Auto-decision response code:
• A - Approve
• D - Decline
• R - Review
• E – Escalate
Same as value FcResponseCode
Score
C
N
Kount Score
Geox
C
AN
2
The persona-related country with the highest probability of fraud
Brand
C
AN
4
Brand of the credit card used: Amex, MSTR
Velo
C
N
Quantity of orders seen from persona within last 14 days
Vmax
C
N
Quantity of orders from persona within the most active 6-hour window in last 14 days
Network
C
AN
1
Riskiest network type associated
with persona within the
last 14 days
• A - Anonymous
• H - High School
• L - Library
• N - Normal
• O - Open Proxy
• P - Prison
• S - Satellite
Kaptcha
C
BOOL
Whether or not the Data Collector process collected device data
Proxy
C
BOOL
Was a proxy server detected with this order
Emails
C
N
Total number of unique email addresses associated with the persona as seen by Kount
HttpCountry
C
AN
2
User Home country the device owner has set in the device’s Control Panel
TimeZone
C
AN
6
The timezone the device owner, has set in the device’s Control Panel. The value listed represents the number of minutes from Greenwich Meantime.
Divide by 60 to get the number of hours.
Cards
C
N
Total number of credit cards associated with the persona as seen by Kount
PcRemote
C
BOOL
Is the device enabled to use PC Remote software
Devices
C
N
Total number of unique devices associated with the persona as seen by Kount
DeviceLayers
C
AN
55
Five device layers represent the operating system, browser, javascript, cookie, and flash settings. Device layers are used to create the device fingerprint.
MobileForwarder
C
BOOL
If the device is mobile, is it using a forwarder to process the carrier’s service?
VoiceDevice
C
BOOL
Is the device voice-activated?
LocalTime
C
AN
20
The local time the device owner has set in the device’s Control Panel
FingerPrint
C
AN
32
The unique fingerprint of the device placing the order
Flash
C
BOOL
A flag to indicate if the device placing the order has ’flash’ enabled or not
Language
C
AN
2
The language the device owner has set in the device’s Control Panel
Country
C
AN
2
Two-character ISO country code associated with the physical device
Cookies
C
BOOL
Flag to indicate if the device placing the order has ’cookies’ enabled.
MobileDevice
C
BOOL
Is the device placing the order of a mobile nature (iPhone, Android, Blackberry, iPad, etc.)
Site
C
AN
8
Website or Merchant ID (processor) identifier of where the order originated
IPAddress
C
N
Proxy IP address
IPAddressLatitude
C
N
Latitude of the proxy IP address
IPAddressLongitude
C
N
Longitude of the proxy IP address
IPAddressCountry
C
AN
2
Country of Proxy IP address (2, US)
IPAddressRegion
C
AN
2
State/Region of the proxy IP address
IPAddressCity
C
AN
255
City of the proxy IP address
IPAddressOrganization
C
AN
64
Owner of the IP address or address block
DateDeviceFirstSeen
C
AN
10
Date Device First Seen
UserAgentString
C
AN
1024
User Agent String
DeviceScreenResolution
C
AN
10
Device screen resolution
OS
C
AN
64
Operating System
ErrorCode
C
AN
Error code returned from Kount.
Browser
C
AN
64
Web Browser
Javascript
C
BOOL
Flag to indicate if the device placing the order has ’javascript’ enabled or not
MobileType
C
AN
32
iPhone; Android; iPad, etc.
PiercedIPAddress
N
Pierced IP address
PiercedIPAddressLatitude
C
N
Latitude of the pierced IP address
PiercedIPAddressLongitude
C
N
Longitude of the pierced IP address
PiercedIPAddressCountry
C
AN
2
Country of pierced IP address (2, US)
PiercedIPAddressRegion
C
AN
2
State/Region of the pierced IP address
PiercedIPAddressCity
C
AN
255
City of the pierced IP address
PiercedIPAddressOrganization
C
AN
64
Owner of pierced IP address or address block
ReasonCode
C
AN
16
Custom Reason Code associated with Rule Action
Region
C
AN
2
The region associated with the device location

### Tables

| Parameter Name | Req | Format | Length Max/Value | Description |
| --- | --- | --- | --- | --- |
| FcDetails | C | Data |  | Data received directly from Kount. |
| Version | C | AN | 4 | Version of Kount |
| Mode | C | AN | 1 | Fixed value U |
| TransactionId | C | AN | 12 | Kount transaction ID number |
| MerchantId | C | N |  | Kount Merchant ID |
| SessionId | C | AN | 32 | Unique Session ID |
| OrderNumber | C | AN | 32 | Merchant’s Order Number |
| Auto | C | AN | 1 | Auto-decision response code:• A - Approve• D - Decline• R - Review• E – EscalateSame as value FcResponseCode |
| Score | C | N |  | Kount Score |
| Geox | C | AN | 2 | The persona-related country with the highest probability of fraud |
| Brand | C | AN | 4 | Brand of the credit card used: Amex, MSTR |
| Velo | C | N |  | Quantity of orders seen from persona within last 14 days |
| Vmax | C | N |  | Quantity of orders from persona within the most active 6-hour window in last 14 days |
| Network | C | AN | 1 | Riskiest network type associatedwith persona within thelast 14 days• A - Anonymous• H - High School• L - Library• N - Normal• O - Open Proxy• P - Prison• S - Satellite |
| Kaptcha | C | BOOL |  | Whether or not the Data Collector process collected device data |
| Proxy | C | BOOL |  | Was a proxy server detected with this order |
| Emails | C | N |  | Total number of unique email addresses associated with the persona as seen by Kount |
| HttpCountry | C | AN | 2 | User Home country the device owner has set in the device’s Control Panel |
| TimeZone | C | AN | 6 | The timezone the device owner, has set in the device’s Control Panel. The value listed represents the number of minutes from Greenwich Meantime.Divide by 60 to get the number of hours. |
| Cards | C | N |  | Total number of credit cards associated with the persona as seen by Kount |
| PcRemote | C | BOOL |  | Is the device enabled to use PC Remote software |
| Devices | C | N |  | Total number of unique devices associated with the persona as seen by Kount |
| DeviceLayers | C | AN | 55 | Five device layers represent the operating system, browser, javascript, cookie, and flash settings. Device layers are used to create the device fingerprint. |
| MobileForwarder | C | BOOL |  | If the device is mobile, is it using a forwarder to process the carrier’s service? |
| VoiceDevice | C | BOOL |  | Is the device voice-activated? |
| LocalTime | C | AN | 20 | The local time the device owner has set in the device’s Control Panel |
| FingerPrint | C | AN | 32 | The unique fingerprint of the device placing the order |
| Flash | C | BOOL |  | A flag to indicate if the device placing the order has ’flash’ enabled or not |
| Language | C | AN | 2 | The language the device owner has set in the device’s Control Panel |
| Country | C | AN | 2 | Two-character ISO country code associated with the physical device |
| Cookies | C | BOOL |  | Flag to indicate if the device placing the order has ’cookies’ enabled. |
| MobileDevice | C | BOOL |  | Is the device placing the order of a mobile nature (iPhone, Android, Blackberry, iPad, etc.) |
| Site | C | AN | 8 | Website or Merchant ID (processor) identifier of where the order originated |
| IPAddress | C | N |  | Proxy IP address |
| IPAddressLatitude | C | N |  | Latitude of the proxy IP address |
| IPAddressLongitude | C | N |  | Longitude of the proxy IP address |
| IPAddressCountry | C | AN | 2 | Country of Proxy IP address (2, US) |
| IPAddressRegion | C | AN | 2 | State/Region of the proxy IP address |
| IPAddressCity | C | AN | 255 | City of the proxy IP address |
| IPAddressOrganization | C | AN | 64 | Owner of the IP address or address block |
| DateDeviceFirstSeen | C | AN | 10 | Date Device First Seen |
| UserAgentString | C | AN | 1024 | User Agent String |
| DeviceScreenResolution | C | AN | 10 | Device screen resolution |
| OS | C | AN | 64 | Operating System |
| ErrorCode | C | AN |  | Error code returned from Kount. |
| Browser | C | AN | 64 | Web Browser |
| Javascript | C | BOOL |  | Flag to indicate if the device placing the order has ’javascript’ enabled or not |
| MobileType | C | AN | 32 | iPhone; Android; iPad, etc. |
| PiercedIPAddress |  | N |  | Pierced IP address |
| PiercedIPAddressLatitude | C | N |  | Latitude of the pierced IP address |
| PiercedIPAddressLongitude | C | N |  | Longitude of the pierced IP address |
| PiercedIPAddressCountry | C | AN | 2 | Country of pierced IP address (2, US) |
| PiercedIPAddressRegion | C | AN | 2 | State/Region of the pierced IP address |
| PiercedIPAddressCity | C | AN | 255 | City of the pierced IP address |
| PiercedIPAddressOrganization | C | AN | 64 | Owner of pierced IP address or address block |
| ReasonCode | C | AN | 16 | Custom Reason Code associated with Rule Action |
| Region | C | AN | 2 | The region associated with the device location |


---

## FcResponseCode

**URL:** https://developer.powertranz.com/docs/fcresponsecode  
**Path:** `/docs/fcresponsecode`

FcResponseCode represents the response code returned by Kount's system after analyzing a transaction for potential fraud. The "FcResponseCode" provides valuable insights into the risk level associated with the specific transaction.
The FcResponseCode provides The Kount result of the transaction.  These responses can be used in rule creation within the Kount platform to return a specified result when different risk scenarios are defined and met.
Kount Result
Meaning
A
Approved
D
Declined
E
Escalate
R
Review
📘
Good to know !
A 3DS authentication will be performed if the
FCResponseCode
is not a Decline (
D
) and the ThreeDSecure flag is set to true in the initial request.

### Tables

| Kount Result | Meaning |
| --- | --- |
| A | Approved |
| D | Declined |
| E | Escalate |
| R | Review |


---

## FcScore

**URL:** https://developer.powertranz.com/docs/fcscore  
**Path:** `/docs/fcscore`

"FcScore" represents  the Kount "Persona Score" which defines the risk level associated with the transaction. It ranges from 0 to 99, with higher scores indicating a higher likelihood of fraud. The Persona Technology identifies direct and indirect links between transactions based on common attributes. Use the "FcScore" as a continuous measure of risk. For example, you might consider transactions with "FcScore" above a certain threshold (e.g., 70) as high-risk transactions.
More information on Kount rules assessment and scoring can be found in the Fraud Check Service section.
📘
Note !
More information on Kount rules assessment and scoring can be found in the Fraud Check Service section.


---

## FPI 3DS

**URL:** https://developer.powertranz.com/docs/fpi-3ds  
**Path:** `/docs/fpi-3ds`

Introduction
This document is intended as a resource for developers seeking to integrate Powertranz payment processing functionalities into a merchant's website infrastructure. Tailored to technical audiences, this integration guide delves into the intricacies of a full 3DS integration method for executing 3DS e-commerce transactions.
E-Commerce with 3D-Secure
The Powertranz gateway supports EMV 3D-Secure versions 2.x for cardholder authentication and sends financial requests (authorization, sale, refund, or void) to the payment networks for cardholder authorization.
A 3D-Secure Request is initiated using the Auth, Sale, or RiskMgmt API methods with the 3D-Secure flag enabled. The FPI 3DS integration method will give you complete control to handle the required interactions for a 3DS 2.0 authentication.
There are different possible flows for browser-based 3DS 2.X authentications. The flow to take is determined by the response received in the pre-authentication step, which will guide you on what to do next.
Challenge flow where the cardholder is redirected to the issuing bank ACS server to complete one or more
challenge requests.
Frictionless, where there is no interaction between the cardholder and the issuing bank
Device FingerPrinting
Device fingerprinting refers to the process of uniquely identifying a user's device based on various attributes. This identification helps to ensure that the transaction is being initiated from a trusted or known device.
Issuing banks, might require  "Device Fingerprint" to help them decide whether to authenticate the cardholder through frictionless or  challenge flow.
Powertranz will handle and facilitate interactions required to submit "Device FingerPrint"  to issuer.
Available endpoints
Endpoint
Description
Type
Method
URL
Alive
Gateway status
Non-financial
GET
<API Root>/api/alive
Auth
Performs an authorization securing funds for later capture.
Financial
POST
<API Root>/api/auth
Sale
Performs an authorization with capture.
Financial
POST
<API Root>/api/sale
RiskMgmt
Non-financial transaction. Used for 3DS authentication only or to tokenize a card.
Non-financial
POST
<API Root>/api/riskmgmt
3DS2/Authenticate
This must be called only if device fingerprint is required
Financial
POST
<API Root>/api/3DS2/Authenticate
Payment
Payment Completion for
3DS pre-authenticated
sale or authorization
transactions.
Financial
POST
<API Root>/api/Payment
Capture
Capture a previously authorized transaction.
Financial
POST
<API Root>/api/capture
Refund
Refund a previously authorized transaction
Financial
POST
<API Root>/api/refund
Void
Void an authorization.
Financial
POST
<API Root>/api/void
📘
Note !
For
3DS it is required
that the following fields be sent for all 3DS authentication requests:
“CardholderName”
and
“EmailAddress”
and/or
“PhoneNumber”
(one of the two as a minimum)
Transaction Flow
Step
Description
1.1
The merchant web server displays the finalized shopping cart to the cardholder.
1.2
The cardholder checks out.
1.3
The merchant collects the cardholder payment information, billing address,
Browser Information
and
preferred challenge window size
,  then sends an Auth, Sale, or RiskMgmt request with the 3DS flag enabled.
1.4
Using the card number provided in the request, Powertranz will inquire whether the card supports 3D-Secure. If it is, the system will also check issuer bank's capabilities and whether they require device fingerprinting.
IsoResponseCode
* returned in the response  will carry important information about next steps.
3D0
*: it means issuer completed 3DS authentication using
frictionless flow
and no further cardholder interaction is required.
3D5
*: This Response code mandates a request for device fingerprinting. after this step, issuer decides about frictionless or challenge flow.
3D6
*: this means issuer wants to continue with authentication using challenge fllow.
1.4.1
Device Fingerprinting (3D5)
If you receive a 3D5 response, it means that the ACS server has requested a device fingerprinting/3DS Method. You will need to obtain the cardholder’s 3DS 2 device fingerprint and send this to the ACS server in a hidden iframe (more details about iFrame are described in the next section).
1.4.2
After fingerprinting, 3DS2/Authenticate should be called to continue with 3DS 2.X authentication process. You should pass the SpiToken to the authenticate endpoint.
1.5
The Powertranz 3DS server contacts the relevant Directory Server to obtain 3DS Authentication results.
The Powertranz response will include an IsoResponseCode.
1.5.1
Frictionless flow (IsoResponseCode = 3D0)
If the IsoResponseCode returned is 3D0, the transaction is considered frictionless and the authentication status will be present in the response message, meaning that 3DS2 authentication is completed.
1.5.2
Challenge flow (IsoResponseCode = 3D6)
If a challenge flow is required by issuer bank, Powertranz will facilitate it by sending a Java Script code in "RedirectData" within the response. When passed on to the cardholder browser in an iFrame, cardholder browser will interact with issuer bank ACS.
1.5.2.1
The cardholder will be prompted to complete one or many challenges presented by the issuing bank ACS server and once the challenge is complete, the results will be posted back to Powertranz by issuer.
1.5.2.2
Powertranz posts the result to MerchantResponseURL and merchant will remove the iFrame and present the cardholder with the final 3DS result.
FPI Flow
Examples
Now let's go through a few example cases with sample request and responses.
📘
Requirements
Make sure to include the
required headers
.
1- Authorization request with 3DS2 Authentication (Frictionless)
Here's an example of calling the "/Auth" endpoint. In FPI integration method, you should collect browser info and preferred challenge window size and include it in the request.
JSON
{
"transactionIdentifier": "",
"totalAmount": 1.0,
"currencyCode": "978",
"threeDSecure": true,
"source": {
"cardPan": "4012000000020071",
"cardCvv": "123",
"cardExpiration": "2512"
},
"externalIdentifier": "Fully Frictionless",
"orderIdentifier": "Your Order Identifier",
"extendedData": {
"threeDSecure": {
"merchantResponseUrl": "https://Your.Merchant.Website/MerchantResponse",
"challengeWindowSize": 0
},
"browserInfo": {
"language": "en-US",
"screenHeight": "1024",
"screenWidth": "1280",
"timeZone": "180",
"userAgent": "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/77.0.3865.90 Safari/537.36",
"ip": "::1",
"javaEnabled": false,
"javascriptEnabled": true,
"colorDepth": "24"
}
}
}
The JavaScript cod snippet below collects Browser information.
Browser Details Collection Sample (JavaScript)
JavaScript
function GetBrowserInfo() {
const screenWidth = window && window.screen ? window.screen.width : '';
const screenHeight = window && window.screen ? window.screen.height : '';
const colorDepth = window && window.screen ? window.screen.colorDepth : '';
const userAgent = window && window.navigator ? window.navigator.userAgent : '';
const javaEnabled = window && window.navigator ? navigator.javaEnabled() : false;
const javascriptEnabled = true;
let language = '';
if (window && window.navigator) {
language = window.navigator.language ? window.navigator.language :
window.navigator.browserLanguage;
}
const d = new Date();
const timeZoneOffset = d.getTimezoneOffset();
const browserInfo = {
screenWidth,
screenHeight,
colorDepth,
userAgent,
timeZoneOffset,
language,
javaEnabled,
javascriptEnabled
};
return browserInfo;
};
Powertranz processes the request and connects to issuer bank via payment network Directory Server. If the issuer succefully authenticates the cardholder using a frictionless flow, the response returned from Powertranz contains authentication results similar to below
JSON
{
"TransactionType": 1,
"Approved": false,
"TransactionIdentifier": "2ed71b39-1c7a-4bca-9c60-62be8025ff00",
"TotalAmount": 1.00,
"CurrencyCode": "978",
"CardBrand": "Visa",
"IsoResponseCode": "3D0",
"ResponseMessage": "3DS complete",
"RiskManagement": {
"ThreeDSecure": {
"Eci": "05",
"Cavv": "AJkBCQIGiIYplVGQaQaIAAAAAAA=",
"Xid": "8b76969f-18ee-4556-b467-4c296dd02ca7",
"AuthenticationStatus": "Y",
"Token": "47rhzxpsykleuqskmvf42xp2yejqubz9ozmennje9i41hgje1-iseenw5eb",
"ProtocolVersion": "2.1.0",
"FingerprintIndicator": "U",
"DsTransId": "935cbb83-3483-497f-b2dd-c9029128efdd",
"ResponseCode": "3D0"
}
},
"ExternalIdentifier": "Fully Frictionless",
"OrderIdentifier": "Your Order Identifier",
"SpiToken": "47rhzxpsykleuqskmvf42xp2yejqubz9ozmennje9i41hgje1-iseenw5eb"
}
If we take a look at the response , it contains an IsoResponseCode of "3D0" ( 3DS authentication completed) , an AuthenticationStatus of "Y" (Authenticated) , the ECI value of value "05" and a Cavv value . We can interpret this response as successful 3DS authentication.
To complete the financial portion of the transaction, integrators should call "/payment" and pass the SpiToken in an HTTP Post request.  Powertranz will send the transaction to the relevant payment network and reply to the merchant.
📘
The payment completion request does not require PowerTranz-PowerTranzId and Powertranz-PowerTranzPassword values in the header
For this request, the payload is just the SPI Token surrounded by quotes.
JSON
"47rhzxpsykleuqskmvf42xp2yejqubz9ozmennje9i41hgje1-iseenw5eb"
If successful, the response will look like this:
JSON
{
"TransactionType": 1,
"Approved": true,
"AuthorizationCode": "123456",
"TransactionIdentifier": "2ed71b39-1c7a-4bca-9c60-62be8025ff00",
"TotalAmount": 1.00,
"CurrencyCode": "978",
"RRN": "323716677043",
"CardBrand": "Visa",
"IsoResponseCode": "00",
"ResponseMessage": "Transaction is approved",
"ExternalIdentifier": "Fully Frictionless",
"OrderIdentifier": "Your Order Identifier"
}
Above response has approved flag as true and the IsoResponseCode is "00" . We can interpret this response as an approved authorization.
2- Authorization request with 3DS2 Authentication (Device FingerPrinting + Challenge)
First, you send a request to the "/Auth" endpoint, same as we demonstrated in the previous example.
JSON
{
"transactionIdentifier": "",
"totalAmount": 1.0,
"currencyCode": "978",
"threeDSecure": true,
"source": {
"cardPan": "4012010000020005",
"cardCvv": "123",
"cardExpiration": "2512"
},
"externalIdentifier": "Challenge + Device FP",
"orderIdentifier": "Your Order Identifier",
"extendedData": {
"threeDSecure": {
"merchantResponseUrl": "https://Your.MerchantResponse.URL/",
"challengeWindowSize": 0
},
"browserInfo": {
"language": "en-US",
"screenHeight": "1024",
"screenWidth": "1280",
"timeZone": "180",
"userAgent": "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/77.0.3865.90 Safari/537.36",
"ip": "::1",
"javaEnabled": false,
"javascriptEnabled": true,
"colorDepth": "24"
}
}
}
Powertranz processes the request which includes checking issuer bank capabilities maintained locally. If issuer bank requires Device Fingerprint, Powertranz will return "3D5" in "IsoResponseCode" with instructions to complete Device Fingerprinting. this instruction is contained within "RedirectData" which is piece of Java Script code that handles posting "
ThreeDSMethodData
" to issuer bank. lets have a look to the sample response.
JSON
{
"TransactionType": 1,
"Approved": false,
"TransactionIdentifier": "fcc24499-ebc8-4297-952f-e052f69ed544",
"TotalAmount": 1.00,
"CurrencyCode": "978",
"CardBrand": "Visa",
"IsoResponseCode": "3D5",
"ResponseMessage": "Fingerprint device",
"RiskManagement": {
"ThreeDSecure": {
"Xid": "e317f166-1943-44ba-a990-50b3155bb7de",
"Token": "2juw6dynij2agajibjiwfm47u0112f3e3f09talhy6o7i9mxdy-iseenw5eb",
"RedirectData": "<!DOCTYPE html>
<html>
<head></head>
<body>
<form id="fingerprintdevice" name="fingerprintdevice" action="https://powertranztestframeworkdsacssimulator.azurewebsites.net/acs/fingerprint" method="POST">
<input name="threeDSMethodData" id="threeDSMethodData" type="hidden" value="eyJ0aHJlZURTTWV0aG9kTm90aWZpY2F0aW9uVVJMIjoiaHR0cHM6Ly9kZXYucHRyYW56LmNvbS9hcGkvM0RTMi9NZXRob2ROb3RpZnkiLCJ0aHJlZURTU2VydmVyVHJhbnNJRCI6ImUzMTdmMTY2LTE5NDMtNDRiYS1hOTkwLTUwYjMxNTViYjdkZSJ9">
</form>
<script>window.onload=submitForm;function submitForm() {document.getElementById('fingerprintdevice').submit();}</script>
</body>
</html>",
"AuthenticateUrl": "https://staging.ptranz.com/api/3DS2/Authenticate",
"ResponseCode": "3D5"
}
},
"externalIdentifier": "Challenge + Device FP",
"orderIdentifier": "Your Order Identifier",
"SpiToken": "2juw5dynij2agajibjiwfm47u0112e3e3f09talhy6o7i9mxdy-iseenw5eb"
}
You should inject "RedirectData" in an hidden iFrame and the code will POST required data to issuer bank. after this POST, device fingerprinting is complete and  you don't have to wait for response from issuer bank, however according to EMV 3DS2 standard issuer bank should reply to you with a HTTP 200 OK response without reposne body.
now, we should continue with 3DS2 authentication by POSTing
SpiToken
to "/3DS2/Authenticate".
JSON
"2juw6dynij2agajibjiwfm47u0112e3e3f09talhy6o7i9mxdy-iseenw5eb"
Powertranz communicates with issuer bank, and returns the response. If the cardholder and their card are in good status with issuer bank systems, issuer either completes authentication (Frictionless Flow) or decides to challenge cardholder (Challenge Flow). In the challenge flow the response returned from Powertranz looks similar to below snippet. As you can see the response has "IsoResponseCode" as 3D6 and   "AuthenticationStatus" as C. This indicates the issuer wants to continue with Challenge Flow.
JSON
{
"TransactionType": 1,
"Approved": false,
"TransactionIdentifier": "fcc24499-ebc8-4297-952f-e052f69ed544",
"TotalAmount": 1.00,
"CurrencyCode": "978",
"CardBrand": "Visa",
"IsoResponseCode": "3D6",
"ResponseMessage": "Challenge payer",
"RiskManagement": {
"ThreeDSecure": {
"Eci": "05",
"Xid": "e317f166-1943-44ba-a990-50b3155bb7de",
"AuthenticationStatus": "C",
"Token": "2juw6dynij2agajibjiwfm47u0112e3e3f09talhy6o7i9mxdy-iseenw5eb",
"RedirectData": "<!DOCTYPE html>
<html>
<head></head>
<body>
<form id="challengepayer" name="challengepayer" action="https://powertranztestframeworkdsacssimulator.azurewebsites.net/acs/vts" method="POST">
<input name="creq" id="creq" type="hidden" value="eyJtZXNzYWdlVHlwZSI6IkNSZXEiLCJtZXNzYWdlVmVyc2lvbiI6IjIuMS4wIiwidGhyZWVEU1NlcnZlclRyYW5zSUQiOiJlMzE3ZjE2Ni0xOTQzLTQ0YmEtYTk5MC01MGIzMTU1YmI3ZGUiLCJhY3NUcmFuc0lEIjoiNmVkZTQ4ODYtZjI1My00MTRlLTg0NTQtNGUwODc5ZGQyNjdjIiwiY2hhbGxlbmdlV2luZG93U2l6ZSI6IjAxIiwidHJhbnNUeXBlIjoiMDEifQ">
<input name="threeDSSessionData" id="threeDSSessionData" type="hidden" value="Mmp1dzZkeW5pajJhZ2FqaWJqaXdmbTQ3dTAxMTJlM2UzZjA5dGFsaHk2bzdpOW14ZHktaXNlZW53NWVi">
</form>
<script>window.onload=submitForm;function submitForm() {document.getElementById('challengepayer').submit();}</script>
</body>
</html>",
"ProtocolVersion": "2.1.0",
"FingerprintIndicator": "Y",
"DsTransId": "f407e1f8-e030-4bab-bcc1-de982cc79fc3",
"ResponseCode": "3D6",
"CardholderInfo": "Additional authentication is needed for this transaction, please contact(Issuer Name) at xxx - xxx - xxxx."
}
},
"externalIdentifier": "Challenge + Device FP",
"orderIdentifier": "Your Order Identifier",
"SpiToken": "2juw6dynij2agajibgiwfm47u0112e3e3f09talhy6o7i9mxdy-iseenw5eb"
}
Now, to start challenge flow, you should inject HTML code returned in "RedirectData" into card holder browser.  below code snippets shows how you may create an iFrame and bind it to "RedirectData".
iFrame Creation
iFrame Creation
<iframe id="threedsIframe" height="520" width="870" allowtransparency="true" frameborder="0"
style="borderstyle:solid;border-width:0px;padding-left:5%;background-color:none transparent">
</iframe>
Redirect
Redirect
<script type="text/javascript">
$(document).ready(function() {
document.getElementById("threedsIframe").srcdoc = "@Html.Raw(HtmlEncode(RedirectData))";
})
</script>
After this, the process will continue in the context of the IFrame. The cardholder will be challenged to add further authentication. For example a form will appear in the iFrame, and the cardholder should enter additional information.
For instance, let's consider the following challenge generated by our test card. In order to proceed, you will need to input the password "3ds2" (without the quotation marks).
Sample Challenge Form
Please note iFrame within cardholder browser directly interacts with issuer ACS, and once the challenge is completed, issuer bank notifies Powertranz with challenge results. Powertranz processes the issuer bank's response and returns it to "MerchantReponseURL" originally posted in the request. Powertranz response at this stage looks like below
JSON
{
"TransactionType": 1,
"Approved": false,
"TransactionIdentifier": "fcc24499-ebc8-4297-952f-e052f69ed544",
"TotalAmount": 1,
"CurrencyCode": "978",
"CardBrand": "Visa",
"IsoResponseCode": "3D0",
"ResponseMessage": "3DS complete",
"RiskManagement": {
"ThreeDSecure": {
"Eci": "05",
"Cavv": "AJkBCQIGiIYplVGQaQaIAAAAAAA=",
"Xid": "e317f166-1943-44ba-a990-50b3155bb7de",
"AuthenticationStatus": "Y",
"Token": "2juw6dynij2agajibjiwfm47u0112e3e3f09talhy6o7i9mxdy-iseenw5eb",
"ProtocolVersion": "2.1.0",
"FingerprintIndicator": "Y",
"DsTransId": "f407e1f8-e030-4bab-bcc1-de982cc79fc3",
"ResponseCode": "3D0"
}
},
"externalIdentifier": "Challenge + Device FP",
"orderIdentifier": "Your Order Identifier",
"SpiToken": "2juw6dynij2agajibjiwfm47u0112e3e3f09talhy6o7i9mxdy-iseenw5eb"
}
Response contains an IsoResponseCode of "3D0" ( 3DS authentication completed) , an  AuthenticationStatus of "Y" (Authenticated) , an  ECI value of "05"  and Cavv. We can interpret this response as successful 3DS authentication result .
We must now remove the iFrame as its lifespan is intended to be very short-lived and transparent to the cardholder browser. Please note, iFrames, for security reasons, block multiple things, such as session cookies, etc... So it is essential to include a redirect to exit the iFrame. below code snippet might give you an idea how to complete this step.
Removal and Redirect
Removal and Redirect
<script>
window.onload = redirectParent;
function redirectParent() {
window.parent.location = './AuthenticationResult'; //Adjust the page location to your needs
}
</script>
To complete the payment portion of the transaction, merchants should call "/payment" and pass the SpiToken in an HTTP Post request. PowerTranz will send the transaction to the relevant payment network and reply to the merchant.
📘
The payment completion request does not require PowerTranz-PowerTranzId and PowerTranz-PowerTranzPassword values in the header
📘
The payment completion request will be declined by default if the 3DS authentication is unsuccessful. Consequently, there is no need to initiate the payment completion if the  3DS authentication is unsuccessful.
For this request, the payload is just the SPI Token surrounded by quotes.
JSON
"SPI_TOKEN"
If successful, the response will look like this:
JSON
{
"TransactionType": 1,
"Approved": true,
"AuthorizationCode": "123456",
"TransactionIdentifier": "Your TransactionIdentifier from the payload should be reflected here",
"TotalAmount": 1.00,
"CurrencyCode": "840",
"RRN": "307522590956",
"CardBrand": "Visa",
"IsoResponseCode": "00",
"ResponseMessage": "Transaction is approved",
"PanToken": "1glhritqittv5cslkx5awmljha8cjrntjjnawagki4czpg9qap",
"OrderIdentifier": "Your order identifier from the payload should be reflected here"
}
The above response has approved flag  as true and the IsoResponseCode  is "00"  . We can interpret this response as an approved authorization.
💬 We're here to help!
If you get stuck,
shoot us an email
.

### Code Examples

```
{
  "transactionIdentifier": "",
  "totalAmount": 1.0,
  "currencyCode": "978",
  "threeDSecure": true,
  "source": {
    "cardPan": "4012000000020071",
    "cardCvv": "123",
    "cardExpiration": "2512"
  },
  "externalIdentifier": "Fully Frictionless",
  "orderIdentifier": "Your Order Identifier",
  "extendedData": {
   
    "threeDSecure": {
      "merchantResponseUrl": "https://Your.Merchant.Website/MerchantResponse",
      "challengeWindowSize": 0
    },
    "browserInfo": {
      
      "language": "en-US",
      "screenHeight": "1024",
      "screenWidth": "1280",
      "timeZone": "180",
      "userAgent": "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/77.0.3865.90 Safari/537.36",
      "ip": "::1",
      "javaEnabled": false,
      "javascriptEnabled": true,
      "colorDepth": "24"
    }
  }
}
```

```
{
  "transactionIdentifier": "",
  "totalAmount": 1.0,
  "currencyCode": "978",
  "threeDSecure": true,
  "source": {
    "cardPan": "4012000000020071",
    "cardCvv": "123",
    "cardExpiration": "2512"
  },
  "externalIdentifier": "Fully Frictionless",
  "orderIdentifier": "Your Order Identifier",
  "extendedData": {
   
    "threeDSecure": {
      "merchantResponseUrl": "https://Your.Merchant.Website/MerchantResponse",
      "challengeWindowSize": 0
    },
    "browserInfo": {
      
      "language": "en-US",
      "screenHeight": "1024",
      "screenWidth": "1280",
      "timeZone": "180",
      "userAgent": "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/77.0.3865.90 Safari/537.36",
      "ip": "::1",
      "javaEnabled": false,
      "javascriptEnabled": true,
      "colorDepth": "24"
    }
  }
}
```

```
function GetBrowserInfo() {
    const screenWidth = window && window.screen ? window.screen.width : '';
    const screenHeight = window && window.screen ? window.screen.height : '';
    const colorDepth = window && window.screen ? window.screen.colorDepth : '';
    const userAgent = window && window.navigator ? window.navigator.userAgent : '';
    const javaEnabled = window && window.navigator ? navigator.javaEnabled() : false;
    const javascriptEnabled = true;
    let language = '';
    if (window && window.navigator) {
        language = window.navigator.language ? window.navigator.language :
            window.navigator.browserLanguage;
    }
    const d = new Date();
    const timeZoneOffset = d.getTimezoneOffset();
    const browserInfo = {
        screenWidth,
        screenHeight,
        colorDepth,
        userAgent,
        timeZoneOffset,
        language,
        javaEnabled,
        javascriptEnabled
    };
    return browserInfo;
};
```

```
function GetBrowserInfo() {
    const screenWidth = window && window.screen ? window.screen.width : '';
    const screenHeight = window && window.screen ? window.screen.height : '';
    const colorDepth = window && window.screen ? window.screen.colorDepth : '';
    const userAgent = window && window.navigator ? window.navigator.userAgent : '';
    const javaEnabled = window && window.navigator ? navigator.javaEnabled() : false;
    const javascriptEnabled = true;
    let language = '';
    if (window && window.navigator) {
        language = window.navigator.language ? window.navigator.language :
            window.navigator.browserLanguage;
    }
    const d = new Date();
    const timeZoneOffset = d.getTimezoneOffset();
    const browserInfo = {
        screenWidth,
        screenHeight,
        colorDepth,
        userAgent,
        timeZoneOffset,
        language,
        javaEnabled,
        javascriptEnabled
    };
    return browserInfo;
};
```

```
{
  "TransactionType": 1,
  "Approved": false,
  "TransactionIdentifier": "2ed71b39-1c7a-4bca-9c60-62be8025ff00",
  "TotalAmount": 1.00,
  "CurrencyCode": "978",
  "CardBrand": "Visa",
  "IsoResponseCode": "3D0",
  "ResponseMessage": "3DS complete",
  "RiskManagement": {
    "ThreeDSecure": {
      "Eci": "05",
      "Cavv": "AJkBCQIGiIYplVGQaQaIAAAAAAA=",
      "Xid": "8b76969f-18ee-4556-b467-4c296dd02ca7",
      "AuthenticationStatus": "Y",
      "Token": "47rhzxpsykleuqskmvf42xp2yejqubz9ozmennje9i41hgje1-iseenw5eb",
      "ProtocolVersion": "2.1.0",
      "FingerprintIndicator": "U",
      "DsTransId": "935cbb83-3483-497f-b2dd-c9029128efdd",
      "ResponseCode": "3D0"
    }
  },
  "ExternalIdentifier": "Fully Frictionless",
  "OrderIdentifier": "Your Order Identifier",
  "SpiToken": "47rhzxpsykleuqskmvf42xp2yejqubz9ozmennje9i41hgje1-iseenw5eb"
}
```

```
{
  "TransactionType": 1,
  "Approved": false,
  "TransactionIdentifier": "2ed71b39-1c7a-4bca-9c60-62be8025ff00",
  "TotalAmount": 1.00,
  "CurrencyCode": "978",
  "CardBrand": "Visa",
  "IsoResponseCode": "3D0",
  "ResponseMessage": "3DS complete",
  "RiskManagement": {
    "ThreeDSecure": {
      "Eci": "05",
      "Cavv": "AJkBCQIGiIYplVGQaQaIAAAAAAA=",
      "Xid": "8b76969f-18ee-4556-b467-4c296dd02ca7",
      "AuthenticationStatus": "Y",
      "Token": "47rhzxpsykleuqskmvf42xp2yejqubz9ozmennje9i41hgje1-iseenw5eb",
      "ProtocolVersion": "2.1.0",
      "FingerprintIndicator": "U",
      "DsTransId": "935cbb83-3483-497f-b2dd-c9029128efdd",
      "ResponseCode": "3D0"
    }
  },
  "ExternalIdentifier": "Fully Frictionless",
  "OrderIdentifier": "Your Order Identifier",
  "SpiToken": "47rhzxpsykleuqskmvf42xp2yejqubz9ozmennje9i41hgje1-iseenw5eb"
}
```

```
"47rhzxpsykleuqskmvf42xp2yejqubz9ozmennje9i41hgje1-iseenw5eb"
```

```
"47rhzxpsykleuqskmvf42xp2yejqubz9ozmennje9i41hgje1-iseenw5eb"
```

```
{
  "TransactionType": 1,
  "Approved": true,
  "AuthorizationCode": "123456",
  "TransactionIdentifier": "2ed71b39-1c7a-4bca-9c60-62be8025ff00",
  "TotalAmount": 1.00,
  "CurrencyCode": "978",
  "RRN": "323716677043",
  "CardBrand": "Visa",
  "IsoResponseCode": "00",
  "ResponseMessage": "Transaction is approved",
  "ExternalIdentifier": "Fully Frictionless",
  "OrderIdentifier": "Your Order Identifier"
}
```

```
{
  "TransactionType": 1,
  "Approved": true,
  "AuthorizationCode": "123456",
  "TransactionIdentifier": "2ed71b39-1c7a-4bca-9c60-62be8025ff00",
  "TotalAmount": 1.00,
  "CurrencyCode": "978",
  "RRN": "323716677043",
  "CardBrand": "Visa",
  "IsoResponseCode": "00",
  "ResponseMessage": "Transaction is approved",
  "ExternalIdentifier": "Fully Frictionless",
  "OrderIdentifier": "Your Order Identifier"
}
```

```
{
  "transactionIdentifier": "",
  "totalAmount": 1.0,
  "currencyCode": "978",
  "threeDSecure": true,
  "source": {
    "cardPan": "4012010000020005",
    "cardCvv": "123",
    "cardExpiration": "2512"
  },
  "externalIdentifier": "Challenge + Device FP",
  "orderIdentifier": "Your Order Identifier",
  "extendedData": {
    
    "threeDSecure": {
      "merchantResponseUrl": "https://Your.MerchantResponse.URL/",
      "challengeWindowSize": 0
    },
    
    "browserInfo": {
     
      "language": "en-US",
      "screenHeight": "1024",
      "screenWidth": "1280",
      "timeZone": "180",
      "userAgent": "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/77.0.3865.90 Safari/537.36",
      "ip": "::1",
      "javaEnabled": false,
      "javascriptEnabled": true,
      "colorDepth": "24"
    }
  }
}
```

```
{
  "transactionIdentifier": "",
  "totalAmount": 1.0,
  "currencyCode": "978",
  "threeDSecure": true,
  "source": {
    "cardPan": "4012010000020005",
    "cardCvv": "123",
    "cardExpiration": "2512"
  },
  "externalIdentifier": "Challenge + Device FP",
  "orderIdentifier": "Your Order Identifier",
  "extendedData": {
    
    "threeDSecure": {
      "merchantResponseUrl": "https://Your.MerchantResponse.URL/",
      "challengeWindowSize": 0
    },
    
    "browserInfo": {
     
      "language": "en-US",
      "screenHeight": "1024",
      "screenWidth": "1280",
      "timeZone": "180",
      "userAgent": "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/77.0.3865.90 Safari/537.36",
      "ip": "::1",
      "javaEnabled": false,
      "javascriptEnabled": true,
      "colorDepth": "24"
    }
  }
}
```

```
{
  "TransactionType": 1,
  "Approved": false,
  "TransactionIdentifier": "fcc24499-ebc8-4297-952f-e052f69ed544",
  "TotalAmount": 1.00,
  "CurrencyCode": "978",
  "CardBrand": "Visa",
  "IsoResponseCode": "3D5",
  "ResponseMessage": "Fingerprint device",
  "RiskManagement": {
    "ThreeDSecure": {
      "Xid": "e317f166-1943-44ba-a990-50b3155bb7de",
      "Token": "2juw6dynij2agajibjiwfm47u0112f3e3f09talhy6o7i9mxdy-iseenw5eb",
      "RedirectData": "<!DOCTYPE html>
<html>
	<head></head>
	<body>
		<form id="fingerprintdevice" name="fingerprintdevice" action="https://powertranztestframeworkdsacssimulator.azurewebsites.net/acs/fingerprint" method="POST">
			<input name="threeDSMethodData" id="threeDSMethodData" type="hidden" value="eyJ0aHJlZURTTWV0aG9kTm90aWZpY2F0aW9uVVJMIjoiaHR0cHM6Ly9kZXYucHRyYW56LmNvbS9hcGkvM0RTMi9NZXRob2ROb3RpZnkiLCJ0aHJlZURTU2VydmVyVHJhbnNJRCI6ImUzMTdmMTY2LTE5NDMtNDRiYS1hOTkwLTUwYjMxNTViYjdkZSJ9">
		</form>
		<script>window.onload=submitForm;function submitForm() {document.getElementById('fingerprintdevice').submit();}</script>
	</body>
</html>",
      "AuthenticateUrl": "https://staging.ptranz.com/api/3DS2/Authenticate",
      "ResponseCode": "3D5"
    }
  },
 "externalIdentifier": "Challenge + Device FP",
  "orderIdentifier": "Your Order Identifier",
  "SpiToken": "2juw5dynij2agajibjiwfm47u0112e3e3f09talhy6o7i9mxdy-iseenw5eb"
}
```

```
{
  "TransactionType": 1,
  "Approved": false,
  "TransactionIdentifier": "fcc24499-ebc8-4297-952f-e052f69ed544",
  "TotalAmount": 1.00,
  "CurrencyCode": "978",
  "CardBrand": "Visa",
  "IsoResponseCode": "3D5",
  "ResponseMessage": "Fingerprint device",
  "RiskManagement": {
    "ThreeDSecure": {
      "Xid": "e317f166-1943-44ba-a990-50b3155bb7de",
      "Token": "2juw6dynij2agajibjiwfm47u0112f3e3f09talhy6o7i9mxdy-iseenw5eb",
      "RedirectData": "<!DOCTYPE html>
<html>
	<head></head>
	<body>
		<form id="fingerprintdevice" name="fingerprintdevice" action="https://powertranztestframeworkdsacssimulator.azurewebsites.net/acs/fingerprint" method="POST">
			<input name="threeDSMethodData" id="threeDSMethodData" type="hidden" value="eyJ0aHJlZURTTWV0aG9kTm90aWZpY2F0aW9uVVJMIjoiaHR0cHM6Ly9kZXYucHRyYW56LmNvbS9hcGkvM0RTMi9NZXRob2ROb3RpZnkiLCJ0aHJlZURTU2VydmVyVHJhbnNJRCI6ImUzMTdmMTY2LTE5NDMtNDRiYS1hOTkwLTUwYjMxNTViYjdkZSJ9">
		</form>
		<script>window.onload=submitForm;function submitForm() {document.getElementById('fingerprintdevice').submit();}</script>
	</body>
</html>",
      "AuthenticateUrl": "https://staging.ptranz.com/api/3DS2/Authenticate",
      "ResponseCode": "3D5"
    }
  },
 "externalIdentifier": "Challenge + Device FP",
  "orderIdentifier": "Your Order Identifier",
  "SpiToken": "2juw5dynij2agajibjiwfm47u0112e3e3f09talhy6o7i9mxdy-iseenw5eb"
}
```

```
"2juw6dynij2agajibjiwfm47u0112e3e3f09talhy6o7i9mxdy-iseenw5eb"
```

```
"2juw6dynij2agajibjiwfm47u0112e3e3f09talhy6o7i9mxdy-iseenw5eb"
```

```
{
  "TransactionType": 1,
  "Approved": false,
  "TransactionIdentifier": "fcc24499-ebc8-4297-952f-e052f69ed544",
  "TotalAmount": 1.00,
  "CurrencyCode": "978",
  "CardBrand": "Visa",
  "IsoResponseCode": "3D6",
  "ResponseMessage": "Challenge payer",
  "RiskManagement": {
    "ThreeDSecure": {
      "Eci": "05",
      "Xid": "e317f166-1943-44ba-a990-50b3155bb7de",
      "AuthenticationStatus": "C",
      "Token": "2juw6dynij2agajibjiwfm47u0112e3e3f09talhy6o7i9mxdy-iseenw5eb",
      "RedirectData": "<!DOCTYPE html>
<html>
	<head></head>
	<body>
		<form id="challengepayer" name="challengepayer" action="https://powertranztestframeworkdsacssimulator.azurewebsites.net/acs/vts" method="POST">
			<input name="creq" id="creq" type="hidden" value="eyJtZXNzYWdlVHlwZSI6IkNSZXEiLCJtZXNzYWdlVmVyc2lvbiI6IjIuMS4wIiwidGhyZWVEU1NlcnZlclRyYW5zSUQiOiJlMzE3ZjE2Ni0xOTQzLTQ0YmEtYTk5MC01MGIzMTU1YmI3ZGUiLCJhY3NUcmFuc0lEIjoiNmVkZTQ4ODYtZjI1My00MTRlLTg0NTQtNGUwODc5ZGQyNjdjIiwiY2hhbGxlbmdlV2luZG93U2l6ZSI6IjAxIiwidHJhbnNUeXBlIjoiMDEifQ">
			<input name="threeDSSessionData" id="threeDSSessionData" type="hidden" value="Mmp1dzZkeW5pajJhZ2FqaWJqaXdmbTQ3dTAxMTJlM2UzZjA5dGFsaHk2bzdpOW14ZHktaXNlZW53NWVi">
		</form>
		<script>window.onload=submitForm;function submitForm() {document.getElementById('challengepayer').submit();}</script>
	</body>
</html>",
      "ProtocolVersion": "2.1.0",
      "FingerprintIndicator": "Y",
      "DsTransId": "f407e1f8-e030-4bab-bcc1-de982cc79fc3",
      "ResponseCode": "3D6",
      "CardholderInfo": "Additional authentication is needed for this transaction, please contact(Issuer Name) at xxx - xxx - xxxx."
    }
  },
   "externalIdentifier": "Challenge + Device FP",
  "orderIdentifier": "Your Order Identifier",
  "SpiToken": "2juw6dynij2agajibgiwfm47u0112e3e3f09talhy6o7i9mxdy-iseenw5eb"
}
```

```
{
  "TransactionType": 1,
  "Approved": false,
  "TransactionIdentifier": "fcc24499-ebc8-4297-952f-e052f69ed544",
  "TotalAmount": 1.00,
  "CurrencyCode": "978",
  "CardBrand": "Visa",
  "IsoResponseCode": "3D6",
  "ResponseMessage": "Challenge payer",
  "RiskManagement": {
    "ThreeDSecure": {
      "Eci": "05",
      "Xid": "e317f166-1943-44ba-a990-50b3155bb7de",
      "AuthenticationStatus": "C",
      "Token": "2juw6dynij2agajibjiwfm47u0112e3e3f09talhy6o7i9mxdy-iseenw5eb",
      "RedirectData": "<!DOCTYPE html>
<html>
	<head></head>
	<body>
		<form id="challengepayer" name="challengepayer" action="https://powertranztestframeworkdsacssimulator.azurewebsites.net/acs/vts" method="POST">
			<input name="creq" id="creq" type="hidden" value="eyJtZXNzYWdlVHlwZSI6IkNSZXEiLCJtZXNzYWdlVmVyc2lvbiI6IjIuMS4wIiwidGhyZWVEU1NlcnZlclRyYW5zSUQiOiJlMzE3ZjE2Ni0xOTQzLTQ0YmEtYTk5MC01MGIzMTU1YmI3ZGUiLCJhY3NUcmFuc0lEIjoiNmVkZTQ4ODYtZjI1My00MTRlLTg0NTQtNGUwODc5ZGQyNjdjIiwiY2hhbGxlbmdlV2luZG93U2l6ZSI6IjAxIiwidHJhbnNUeXBlIjoiMDEifQ">
			<input name="threeDSSessionData" id="threeDSSessionData" type="hidden" value="Mmp1dzZkeW5pajJhZ2FqaWJqaXdmbTQ3dTAxMTJlM2UzZjA5dGFsaHk2bzdpOW14ZHktaXNlZW53NWVi">
		</form>
		<script>window.onload=submitForm;function submitForm() {document.getElementById('challengepayer').submit();}</script>
	</body>
</html>",
      "ProtocolVersion": "2.1.0",
      "FingerprintIndicator": "Y",
      "DsTransId": "f407e1f8-e030-4bab-bcc1-de982cc79fc3",
      "ResponseCode": "3D6",
      "CardholderInfo": "Additional authentication is needed for this transaction, please contact(Issuer Name) at xxx - xxx - xxxx."
    }
  },
   "externalIdentifier": "Challenge + Device FP",
  "orderIdentifier": "Your Order Identifier",
  "SpiToken": "2juw6dynij2agajibgiwfm47u0112e3e3f09talhy6o7i9mxdy-iseenw5eb"
}
```

```
<iframe id="threedsIframe" height="520" width="870" allowtransparency="true" frameborder="0" 
style="borderstyle:solid;border-width:0px;padding-left:5%;background-color:none transparent">
</iframe>
```

```
<iframe id="threedsIframe" height="520" width="870" allowtransparency="true" frameborder="0" 
style="borderstyle:solid;border-width:0px;padding-left:5%;background-color:none transparent">
</iframe>
```

```
<script type="text/javascript">  
	$(document).ready(function() {
      document.getElementById("threedsIframe").srcdoc = "@Html.Raw(HtmlEncode(RedirectData))";
  })
</script>
```

```
<script type="text/javascript">  
	$(document).ready(function() {
      document.getElementById("threedsIframe").srcdoc = "@Html.Raw(HtmlEncode(RedirectData))";
  })
</script>
```

```
{
  "TransactionType": 1,
  "Approved": false,
  "TransactionIdentifier": "fcc24499-ebc8-4297-952f-e052f69ed544",
  "TotalAmount": 1,
  "CurrencyCode": "978",
  "CardBrand": "Visa",
  "IsoResponseCode": "3D0",
  "ResponseMessage": "3DS complete",
  "RiskManagement": {
    "ThreeDSecure": {
      "Eci": "05",
      "Cavv": "AJkBCQIGiIYplVGQaQaIAAAAAAA=",
      "Xid": "e317f166-1943-44ba-a990-50b3155bb7de",
      "AuthenticationStatus": "Y",
      "Token": "2juw6dynij2agajibjiwfm47u0112e3e3f09talhy6o7i9mxdy-iseenw5eb",
      "ProtocolVersion": "2.1.0",
      "FingerprintIndicator": "Y",
      "DsTransId": "f407e1f8-e030-4bab-bcc1-de982cc79fc3",
      "ResponseCode": "3D0"
    }
  },
 "externalIdentifier": "Challenge + Device FP",
  "orderIdentifier": "Your Order Identifier",
  "SpiToken": "2juw6dynij2agajibjiwfm47u0112e3e3f09talhy6o7i9mxdy-iseenw5eb"
}
```

```
{
  "TransactionType": 1,
  "Approved": false,
  "TransactionIdentifier": "fcc24499-ebc8-4297-952f-e052f69ed544",
  "TotalAmount": 1,
  "CurrencyCode": "978",
  "CardBrand": "Visa",
  "IsoResponseCode": "3D0",
  "ResponseMessage": "3DS complete",
  "RiskManagement": {
    "ThreeDSecure": {
      "Eci": "05",
      "Cavv": "AJkBCQIGiIYplVGQaQaIAAAAAAA=",
      "Xid": "e317f166-1943-44ba-a990-50b3155bb7de",
      "AuthenticationStatus": "Y",
      "Token": "2juw6dynij2agajibjiwfm47u0112e3e3f09talhy6o7i9mxdy-iseenw5eb",
      "ProtocolVersion": "2.1.0",
      "FingerprintIndicator": "Y",
      "DsTransId": "f407e1f8-e030-4bab-bcc1-de982cc79fc3",
      "ResponseCode": "3D0"
    }
  },
 "externalIdentifier": "Challenge + Device FP",
  "orderIdentifier": "Your Order Identifier",
  "SpiToken": "2juw6dynij2agajibjiwfm47u0112e3e3f09talhy6o7i9mxdy-iseenw5eb"
}
```

```
<script>
window.onload = redirectParent;
function redirectParent() {
window.parent.location = './AuthenticationResult'; //Adjust the page location to your needs
}
</script>
```

```
<script>
window.onload = redirectParent;
function redirectParent() {
window.parent.location = './AuthenticationResult'; //Adjust the page location to your needs
}
</script>
```

```
"SPI_TOKEN"
```

```
"SPI_TOKEN"
```

```
{
    "TransactionType": 1,
    "Approved": true,
    "AuthorizationCode": "123456",
    "TransactionIdentifier": "Your TransactionIdentifier from the payload should be reflected here",
    "TotalAmount": 1.00,
    "CurrencyCode": "840",
    "RRN": "307522590956",
    "CardBrand": "Visa",
    "IsoResponseCode": "00",
    "ResponseMessage": "Transaction is approved",
    "PanToken": "1glhritqittv5cslkx5awmljha8cjrntjjnawagki4czpg9qap",
    "OrderIdentifier": "Your order identifier from the payload should be reflected here"
}
```

```
{
    "TransactionType": 1,
    "Approved": true,
    "AuthorizationCode": "123456",
    "TransactionIdentifier": "Your TransactionIdentifier from the payload should be reflected here",
    "TotalAmount": 1.00,
    "CurrencyCode": "840",
    "RRN": "307522590956",
    "CardBrand": "Visa",
    "IsoResponseCode": "00",
    "ResponseMessage": "Transaction is approved",
    "PanToken": "1glhritqittv5cslkx5awmljha8cjrntjjnawagki4czpg9qap",
    "OrderIdentifier": "Your order identifier from the payload should be reflected here"
}
```

### Tables

| Endpoint | Description | Type | Method | URL |
| --- | --- | --- | --- | --- |
| Alive | Gateway status | Non-financial | GET | <API Root>/api/alive |
| Auth | Performs an authorization securing funds for later capture. | Financial | POST | <API Root>/api/auth |
| Sale | Performs an authorization with capture. | Financial | POST | <API Root>/api/sale |
| RiskMgmt | Non-financial transaction. Used for 3DS authentication only or to tokenize a card. | Non-financial | POST | <API Root>/api/riskmgmt |
| 3DS2/Authenticate | This must be called only if device fingerprint is required | Financial | POST | <API Root>/api/3DS2/Authenticate |
| Payment | Payment Completion for3DS pre-authenticatedsale or authorizationtransactions. | Financial | POST | <API Root>/api/Payment |
| Capture | Capture a previously authorized transaction. | Financial | POST | <API Root>/api/capture |
| Refund | Refund a previously authorized transaction | Financial | POST | <API Root>/api/refund |
| Void | Void an authorization. | Financial | POST | <API Root>/api/void |

| Step | Description |
| --- | --- |
| 1.1 | The merchant web server displays the finalized shopping cart to the cardholder. |
| 1.2 | The cardholder checks out. |
| 1.3 | The merchant collects the cardholder payment information, billing address,Browser Informationandpreferred challenge window size,  then sends an Auth, Sale, or RiskMgmt request with the 3DS flag enabled. |
| 1.4 | Using the card number provided in the request, Powertranz will inquire whether the card supports 3D-Secure. If it is, the system will also check issuer bank's capabilities and whether they require device fingerprinting.IsoResponseCode* returned in the response  will carry important information about next steps.3D0*: it means issuer completed 3DS authentication usingfrictionless flowand no further cardholder interaction is required.3D5*: This Response code mandates a request for device fingerprinting. after this step, issuer decides about frictionless or challenge flow.3D6*: this means issuer wants to continue with authentication using challenge fllow. |
| 1.4.1 | Device Fingerprinting (3D5)If you receive a 3D5 response, it means that the ACS server has requested a device fingerprinting/3DS Method. You will need to obtain the cardholder’s 3DS 2 device fingerprint and send this to the ACS server in a hidden iframe (more details about iFrame are described in the next section). |
| 1.4.2 | After fingerprinting, 3DS2/Authenticate should be called to continue with 3DS 2.X authentication process. You should pass the SpiToken to the authenticate endpoint. |
| 1.5 | The Powertranz 3DS server contacts the relevant Directory Server to obtain 3DS Authentication results.The Powertranz response will include an IsoResponseCode. |
| 1.5.1 | Frictionless flow (IsoResponseCode = 3D0)If the IsoResponseCode returned is 3D0, the transaction is considered frictionless and the authentication status will be present in the response message, meaning that 3DS2 authentication is completed. |
| 1.5.2 | Challenge flow (IsoResponseCode = 3D6)If a challenge flow is required by issuer bank, Powertranz will facilitate it by sending a Java Script code in "RedirectData" within the response. When passed on to the cardholder browser in an iFrame, cardholder browser will interact with issuer bank ACS. |
| 1.5.2.1 | The cardholder will be prompted to complete one or many challenges presented by the issuing bank ACS server and once the challenge is complete, the results will be posted back to Powertranz by issuer. |
| 1.5.2.2 | Powertranz posts the result to MerchantResponseURL and merchant will remove the iFrame and present the cardholder with the final 3DS result. |


---

## FPI calls

**URL:** https://developer.powertranz.com/docs/fpi-calls  
**Path:** `/docs/fpi-calls`

If you opt for the FPI integration method during your account setup, please check below tables that outline expected response codes for successful API calls.
FPI 3DS +Challenge flow
Step
Expected/Recommended Result
Note
1- Call  /api/Auth,Sale or RiskMgmt
IsoResponseCode=
3D5
or
3D1
If you receive a different IsoResponseCode check the Response and Status Codes section for details.
2- Call  /api/3DS2/Authenticate
IsoResponseCode =
3D6
Challenge the cardholder
3- Interpret response received  on MerchantResponseURL
IsoResponseCode =
3D0
4- Analyze 3DS authentication Response
RiskManagement.ThreeDSecure.AuthenticationStatus RiskManagement.ThreeDSecure.Cavv RiskManagement.ThreeDSecure.ECI RiskManagement.ThreeDSecure.ResponseCode
Interpret the values returned and decide if you want to proceed with payment completion
5- Call /api/Payment
IsoResponseCode=
00
, Approved=
true
FPI 3DS + Challenge flow + Device FingerPrint
Step
Expected/Recommended Result
Note
1- Call  /api/Auth,Sale or RiskMgmt
IsoResponseCode=
3D5
or
3D1
If you receive a different IsoResponseCode check the Response and Status Codes section for details.
2- Call  /api/3DS2/Authenticate
IsoResponseCode =
3D6
Challenge the cardholder
3- Interpret response received  on MerchantResponseURL
IsoResponseCode =
3D0
4- Analyze 3DS authentication Response
RiskManagement.ThreeDSecure.AuthenticationStatus RiskManagement.ThreeDSecure.Cavv RiskManagement.ThreeDSecure.ECI RiskManagement.ThreeDSecure.ResponseCode
Interpret the values returned and decide if you want to proceed with payment completion
5- Call /api/Payment
IsoResponseCode=
00
, Approved=
true
If you receive Approved
false
and a different IsoResponseCode check the Response and Status Codes section for details.
FPI 3DS + Frictionless + Device FingerPrint
Step
Expected/Recommended Result
Note
1- Call  /api/Auth,Sale or RiskMgmt
IsoResponseCode=
3D5
or
3D1
If you receive a different IsoResponseCode check the Response and Status Codes section for details.
2- Call  /api/3DS2/Authenticate
IsoResponseCode =
3D0
3- Analyze 3DS authentication Response
RiskManagement.ThreeDSecure.AuthenticationStatus RiskManagement.ThreeDSecure.Cavv RiskManagement.ThreeDSecure.ECI RiskManagement.ThreeDSecure.ResponseCode
Interpret the values returned and decide if you want to proceed with payment completion
4- Call /api/Payment
IsoResponseCode=
00
, Approved=
true
If you receive Approved
false
and a different IsoResponseCode check the Response and Status Codes section for details.
FPI 3DS + Frictionless
Step
Expected/Recommended Result
Note
1- Call  /api/Auth,Sale or RiskMgmt
IsoResponseCode=
3D0
or
3D1
If you receive a different IsoResponseCode check the Response and Status Codes section for details.
2- Analyze 3DS authentication Response
RiskManagement.ThreeDSecure.AuthenticationStatus RiskManagement.ThreeDSecure.Cavv RiskManagement.ThreeDSecure.ECI RiskManagement.ThreeDSecure.ResponseCode
Interpret the values returned and decide if you want to proceed with payment completion
3- Call /api/Payment
IsoResponseCode=
00
, Approved=
true
If you receive Approved
false
and a different IsoResponseCode check the Response and Status Codes section for details.
Subsequent Financial Transaction Management Calls
Step
Expected/Recommended Result
Note
3- Call  /api/Capture or /api/Refund or /api/Void
IsoResponseCode=
00
, Approved=
true
If you receive Approved
false
and a different IsoResponseCode check the Response and Status Codes section for details.

### Tables

| Step | Expected/Recommended Result | Note |
| --- | --- | --- |
| 1- Call  /api/Auth,Sale or RiskMgmt | IsoResponseCode=3D5or3D1 | If you receive a different IsoResponseCode check the Response and Status Codes section for details. |
| 2- Call  /api/3DS2/Authenticate | IsoResponseCode =3D6 | Challenge the cardholder |
| 3- Interpret response received  on MerchantResponseURL | IsoResponseCode =3D0 |  |
| 4- Analyze 3DS authentication Response | RiskManagement.ThreeDSecure.AuthenticationStatus RiskManagement.ThreeDSecure.Cavv RiskManagement.ThreeDSecure.ECI RiskManagement.ThreeDSecure.ResponseCode | Interpret the values returned and decide if you want to proceed with payment completion |
| 5- Call /api/Payment | IsoResponseCode=00, Approved=true |  |

| Step | Expected/Recommended Result | Note |
| --- | --- | --- |
| 1- Call  /api/Auth,Sale or RiskMgmt | IsoResponseCode=3D5or3D1 | If you receive a different IsoResponseCode check the Response and Status Codes section for details. |
| 2- Call  /api/3DS2/Authenticate | IsoResponseCode =3D6 | Challenge the cardholder |
| 3- Interpret response received  on MerchantResponseURL | IsoResponseCode =3D0 |  |
| 4- Analyze 3DS authentication Response | RiskManagement.ThreeDSecure.AuthenticationStatus RiskManagement.ThreeDSecure.Cavv RiskManagement.ThreeDSecure.ECI RiskManagement.ThreeDSecure.ResponseCode | Interpret the values returned and decide if you want to proceed with payment completion |
| 5- Call /api/Payment | IsoResponseCode=00, Approved=true | If you receive Approvedfalseand a different IsoResponseCode check the Response and Status Codes section for details. |

| Step | Expected/Recommended Result | Note |
| --- | --- | --- |
| 1- Call  /api/Auth,Sale or RiskMgmt | IsoResponseCode=3D5or3D1 | If you receive a different IsoResponseCode check the Response and Status Codes section for details. |
| 2- Call  /api/3DS2/Authenticate | IsoResponseCode =3D0 |  |
| 3- Analyze 3DS authentication Response | RiskManagement.ThreeDSecure.AuthenticationStatus RiskManagement.ThreeDSecure.Cavv RiskManagement.ThreeDSecure.ECI RiskManagement.ThreeDSecure.ResponseCode | Interpret the values returned and decide if you want to proceed with payment completion |
| 4- Call /api/Payment | IsoResponseCode=00, Approved=true | If you receive Approvedfalseand a different IsoResponseCode check the Response and Status Codes section for details. |

| Step | Expected/Recommended Result | Note |
| --- | --- | --- |
| 1- Call  /api/Auth,Sale or RiskMgmt | IsoResponseCode=3D0or3D1 | If you receive a different IsoResponseCode check the Response and Status Codes section for details. |
| 2- Analyze 3DS authentication Response | RiskManagement.ThreeDSecure.AuthenticationStatus RiskManagement.ThreeDSecure.Cavv RiskManagement.ThreeDSecure.ECI RiskManagement.ThreeDSecure.ResponseCode | Interpret the values returned and decide if you want to proceed with payment completion |
| 3- Call /api/Payment | IsoResponseCode=00, Approved=true | If you receive Approvedfalseand a different IsoResponseCode check the Response and Status Codes section for details. |

| Step | Expected/Recommended Result | Note |
| --- | --- | --- |
| 3- Call  /api/Capture or /api/Refund or /api/Void | IsoResponseCode=00, Approved=true | If you receive Approvedfalseand a different IsoResponseCode check the Response and Status Codes section for details. |


---

## Fraud Check Result

**URL:** https://developer.powertranz.com/docs/fraud-check-result  
**Path:** `/docs/fraud-check-result`

Powertranz’s Fraud Check service main component uses Kount™ (third-party solution & partner), a highly rated fraud scoring engine.
To use this service, a Kount account is required. Please
contact Powertranz support
.
Currently FraudCheck Service is supported on SPI integration types only and following combinations are available:
A FraudCheck request can be a standalone request initiated to the spi/RiskMgmt endpoint or part of a financial transaction (initiated to the spi/auth or spi/sale endpoint).
A FraudCheck request can be combined with a 3DS request by setting the ThreeDSecure flag to true and the FraudCheck flag to true in the same request either to the RiskMgmt endpoint or as part of a financial transaction (initiated to the spi/auth or spi/sale endpoint).
A FraudCheck request can be used with an SPI HPP (hosted payment page) with or without 3DS authentication.
If FraudCheck service request is processed successfully, then the
FraudCheck
response object returned from Powertranz, will contain 4 important items :
ResponseCode
FCResponseCode
FCScore
FcDetails
The below sample FraudCheck response object showcases : ResponseCode, FcResponseCode, FcScore and FcDetails.
JSON
{
"TransactionType": 1,
"Approved": false,
"TransactionIdentifier": "Your GUID from the payload should be reflected here",
"TotalAmount": 1.00,
"CurrencyCode": "840",
"IsoResponseCode": "SP4",
"ResponseMessage": "SPI Preprocessing complete",
"OrderIdentifier": "Your order identifier from the payload should be reflected here",
"RedirectData": "<!DOCTYPE html><html><head></head><body>...</body></html>",
"SpiToken": "SPI TOKEN will be here",
"FraudCheck": {
"FcProvider": "Kount",
"ResponseCode": "FC0",
"FcResponseCode": "A",
"FcScore": "33",
"FcTransId": "K9WC08BB7J9W",
"FcDetails": {
"ErrorCode": "0",
"Version": "0695",
"Mode": "Q",
"TransactionId": "K9WC08BB7J9W",
"MerchantId": "240000",
"SessionId": "bccd03e020704e5fbda6f8d4abb29aeb",
"OrderNumber": "INT-95e75078-7d58-40e8-8053-c3d4",
"Auto": "R",
"Score": "33",
"Geox": "US",
"Brand": "MSTR",
"Velo": "0",
"Vmax": "0",
"Network": "A",
"Kaptcha": "Y",
"Proxy": "N",
"Emails": "1",
"HttpCountry": "US",
"TimeZone": "180",
"Cards": "1",
"PcRemote": "N",
"Devices": "1",
"DeviceLayers": "2D5332442A..23EA1C3E4B.88292C253E.DB16B1D428",
"MobileForwarder": "N",
"VoiceDevice": "N",
"LocalTime": "2022-09-16 10:48",
"FingerPrint": "89E3933F0D384718B1FE447AD311E34B",
"Flash": "N",
"Language": "EN",
"Country": "BM",
"Cookies": "Y",
"MobileDevice": "N",
"Site": "DEFAULT",
"IPAddress": "199.172.239.242",
"IPAddressLatitude": "32.3201",
"IPAddressLongitude": "-64.7376",
"IPAddressCountry": "BM",
"IPAddressRegion": "Hamilton",
"IPAddressCity": "Hamilton",
"IPAddressOrganization": "Internet Bermuda Limited",
"DateDeviceFirstSeen": "2022-09-15",
"UserAgentString": "Mozilla/5.0 (Windows NT6.2; Win64; x64) AppleWebKit/537.36 (KHTML, likeGecko) Chrome/99.0.4844.84 Safari/537.36",
"DeviceScreenResolution": "1080x1920",
"OS": "Windows 8"
}
}
}
🚧
Note !
Receiving time out/error messages in the ThreeDSecure and FraudCheck responses are possible.
If the Kount request was combined with a 3DS request and the Kount process timed/errored out, the 3DS authentication will be processed, and an authentication response will be returned in the ThreeDSecure object.

### Code Examples

```
{  
    "TransactionType": 1,  
    "Approved": false,  
    "TransactionIdentifier": "Your GUID from the payload should be reflected here",  
    "TotalAmount": 1.00,  
    "CurrencyCode": "840",  
    "IsoResponseCode": "SP4",  
    "ResponseMessage": "SPI Preprocessing complete",  
    "OrderIdentifier": "Your order identifier from the payload should be reflected here",  
    "RedirectData": "<!DOCTYPE html><html><head></head><body>...</body></html>",  
    "SpiToken": "SPI TOKEN will be here",  
    "FraudCheck": {  
        "FcProvider": "Kount",  
        "ResponseCode": "FC0",  
        "FcResponseCode": "A",  
        "FcScore": "33",  
        "FcTransId": "K9WC08BB7J9W",  
        "FcDetails": {  
            "ErrorCode": "0",  
            "Version": "0695",  
            "Mode": "Q",  
            "TransactionId": "K9WC08BB7J9W",  
            "MerchantId": "240000",  
            "SessionId": "bccd03e020704e5fbda6f8d4abb29aeb",  
            "OrderNumber": "INT-95e75078-7d58-40e8-8053-c3d4",  
            "Auto": "R",  
            "Score": "33",  
            "Geox": "US",  
            "Brand": "MSTR",  
            "Velo": "0",  
            "Vmax": "0",  
            "Network": "A",  
            "Kaptcha": "Y",  
            "Proxy": "N",  
            "Emails": "1",  
            "HttpCountry": "US",  
            "TimeZone": "180",  
            "Cards": "1",  
            "PcRemote": "N",  
            "Devices": "1",  
            "DeviceLayers": "2D5332442A..23EA1C3E4B.88292C253E.DB16B1D428",  
            "MobileForwarder": "N",  
            "VoiceDevice": "N",  
            "LocalTime": "2022-09-16 10:48",  
            "FingerPrint": "89E3933F0D384718B1FE447AD311E34B",  
            "Flash": "N",  
            "Language": "EN",  
            "Country": "BM",  
            "Cookies": "Y",  
            "MobileDevice": "N",  
            "Site": "DEFAULT",  
            "IPAddress": "199.172.239.242",  
            "IPAddressLatitude": "32.3201",  
            "IPAddressLongitude": "-64.7376",  
            "IPAddressCountry": "BM",  
            "IPAddressRegion": "Hamilton",  
            "IPAddressCity": "Hamilton",  
            "IPAddressOrganization": "Internet Bermuda Limited",  
            "DateDeviceFirstSeen": "2022-09-15",  
            "UserAgentString": "Mozilla/5.0 (Windows NT6.2; Win64; x64) AppleWebKit/537.36 (KHTML, likeGecko) Chrome/99.0.4844.84 Safari/537.36",  
            "DeviceScreenResolution": "1080x1920",  
            "OS": "Windows 8"  
        }  
    }  
}
```

```
{  
    "TransactionType": 1,  
    "Approved": false,  
    "TransactionIdentifier": "Your GUID from the payload should be reflected here",  
    "TotalAmount": 1.00,  
    "CurrencyCode": "840",  
    "IsoResponseCode": "SP4",  
    "ResponseMessage": "SPI Preprocessing complete",  
    "OrderIdentifier": "Your order identifier from the payload should be reflected here",  
    "RedirectData": "<!DOCTYPE html><html><head></head><body>...</body></html>",  
    "SpiToken": "SPI TOKEN will be here",  
    "FraudCheck": {  
        "FcProvider": "Kount",  
        "ResponseCode": "FC0",  
        "FcResponseCode": "A",  
        "FcScore": "33",  
        "FcTransId": "K9WC08BB7J9W",  
        "FcDetails": {  
            "ErrorCode": "0",  
            "Version": "0695",  
            "Mode": "Q",  
            "TransactionId": "K9WC08BB7J9W",  
            "MerchantId": "240000",  
            "SessionId": "bccd03e020704e5fbda6f8d4abb29aeb",  
            "OrderNumber": "INT-95e75078-7d58-40e8-8053-c3d4",  
            "Auto": "R",  
            "Score": "33",  
            "Geox": "US",  
            "Brand": "MSTR",  
            "Velo": "0",  
            "Vmax": "0",  
            "Network": "A",  
            "Kaptcha": "Y",  
            "Proxy": "N",  
            "Emails": "1",  
            "HttpCountry": "US",  
            "TimeZone": "180",  
            "Cards": "1",  
            "PcRemote": "N",  
            "Devices": "1",  
            "DeviceLayers": "2D5332442A..23EA1C3E4B.88292C253E.DB16B1D428",  
            "MobileForwarder": "N",  
            "VoiceDevice": "N",  
            "LocalTime": "2022-09-16 10:48",  
            "FingerPrint": "89E3933F0D384718B1FE447AD311E34B",  
            "Flash": "N",  
            "Language": "EN",  
            "Country": "BM",  
            "Cookies": "Y",  
            "MobileDevice": "N",  
            "Site": "DEFAULT",  
            "IPAddress": "199.172.239.242",  
            "IPAddressLatitude": "32.3201",  
            "IPAddressLongitude": "-64.7376",  
            "IPAddressCountry": "BM",  
            "IPAddressRegion": "Hamilton",  
            "IPAddressCity": "Hamilton",  
            "IPAddressOrganization": "Internet Bermuda Limited",  
            "DateDeviceFirstSeen": "2022-09-15",  
            "UserAgentString": "Mozilla/5.0 (Windows NT6.2; Win64; x64) AppleWebKit/537.36 (KHTML, likeGecko) Chrome/99.0.4844.84 Safari/537.36",  
            "DeviceScreenResolution": "1080x1920",  
            "OS": "Windows 8"  
        }  
    }  
}
```


---

## Glossary

**URL:** https://developer.powertranz.com/docs/glossary  
**Path:** `/docs/glossary`

3DS
3DS (Three-Domain Secure) is an authentication protocol used to add an additional layer of security for online card transactions. It involves three domains: the acquirer domain (the merchant and its bank), the issuer domain (the bank that issued the card), and the interoperability domain (the infrastructure that enables communication between the acquirer and issuer domains). 3DS helps reduce the risk of fraudulent transactions by requiring cardholders to authenticate themselves using a password or other forms of verification.
Hosted Payment Page (HPP)
A Hosted Payment Page (HPP) is a secure web page provided by Powertranz that allows merchants to accept payments from their customers. Instead of handling sensitive payment information directly on their own website, merchants can redirect customers to the HPP, where the payment details are securely entered and processed. The HPP offers a convenient and secure way to handle transactions, as Powertranz takes care of the security and compliance aspects.
Fraud Check
Fraud Check is a feature provided to merchants that allows them to enable a flag for additional fraud prevention measures. This feature helps identify potentially fraudulent transactions by implementing specific checks and rules during the payment process.
CAVV
CAVV (Cardholder Authentication Verification Value) or AAV (Authentication Verification Value) is a cryptographic value generated by issuing bank during the 3DS2 authentication process. It is used to verify the authenticity of the cardholder's authentication. The issuing bank creates the CAVV based on various factors and data exchanged during the 3DS2 flow. This CAVV is then sent back to the merchant as part of the 3DS2 response.
Liability Shift
Liability shift refers to the transfer of financial responsibility for fraudulent transactions during online payments. When a transaction is authenticated using 3DS2, and if it is later found to be fraudulent, the liability for the unauthorized charge shifts from the merchant to the cardholder's bank (card issuer). This means the card issuer will be responsible for refunding the cardholder and covering the financial loss, instead of the merchant. The liability shift helps protect merchants from losses due to fraud and encourages them to adopt 3DS2 for secure online transactions.
ISO8583
ISO 8583 is a widely used international standard for message exchange in payment systems. It defines a structured format for transmitting data between devices, like ATMs, point-of-sale terminals, and financial institutions during payment transactions. ISO 8583 ensures consistency in data communication, enhancing interoperability and security across various payment networks. It covers aspects such as message type identification, data elements, and error handling, forming the foundation for seamless and secure electronic payment processing.
Issuing Bank
An issuing bank is a financial institution that provides payment cards, like credit or debit cards, to customers. It issues cards, manages cardholder accounts, and authorizes transactions. The issuing bank plays a crucial role in ensuring secure and seamless payments, including transaction approvals, account management, and risk mitigation.
Payment Gateway
A payment gateway is a technology platform that facilitates online payment processing between merchants and customers. It securely handles the transfer of payment data, such as credit card information, between the customer, the merchant's website, and the payment processor. The payment gateway ensures encryption, authorization, and communication with various parties involved in the payment process, allowing businesses to accept payments and manage transactions over the internet.
Acquirer
An acquirer, also known as an acquiring bank or merchant acquirer, is a financial institution that enters into agreements with merchants to enable them to accept electronic payments, such as credit and debit card transactions. The acquirer provides merchants with the necessary tools, services, and technology to process and settle payments from customers. It plays a vital role in the payment ecosystem by facilitating the movement of funds from the customer's bank to the merchant's account, ensuring a smooth and secure transaction process.
CNP
CNP stands for "Card-Not-Present." It refers to a type of payment transaction where the cardholder's physical payment card is not presented at the point of sale. Instead, the cardholder provides their card information (such as card number, expiration date, and CVV code) electronically, typically for online or remote purchases. CNP transactions are common in e-commerce, phone orders, and other situations where the cardholder and the merchant are not physically present in the same location during the payment process. These transactions can have different risk profiles compared to card-present transactions due to the higher potential for fraud.
CVV2
CVV2 stands for "Card Verification Value 2." It is a three-digit security code that is typically printed on the back of most credit and debit cards. CVV2 is used as an additional security measure to help verify that the person making an online or card-not-present transaction has physical possession of the card.
ECI
ECI, or Electronic Commerce Indicator, is a component within payment transactions that carries valuable data about the authentication status of an electronic commerce transaction. It provides insights into the level of authentication performed during online payments, particularly within the framework of 3D Secure protocols like 3D Secure 2 (3DS2).
EMV 3DS2
EMV 3DS2 revolutionizes online payment security by optimizing authentication. It facilitates seamless data exchange, employs risk-based authentication, and caters to mobile usage. This fortified approach shields cardholder data, curbs fraud, and ensures a seamless shopping process.
3DS1
3D Secure 1 (3DS1) is an authentication protocol designed to enhance the security of online card transactions. It requires cardholders to complete an additional verification step during the checkout process, typically through a password or a one-time passcode. This added layer of security helps confirm the identity of the cardholder and reduces the risk of fraud in card-not-present (CNP) transactions. EMV 3DS2 was developed as an evolution of 3DS1 to address its limitations and offer a more advanced and user-friendly authentication process.
Authentication
Authentication is the process of verifying the identity of a user, device, or entity attempting to access a system, application, or service. In the context of online payments and digital transactions, authentication helps confirm the legitimacy of a person making a transaction. It typically involves the use of unique identifiers, such as passwords, PINs, biometrics (fingerprints, facial recognition), one-time passcodes, or other secure methods to validate the user's identity.
Authorization
Authorization is the process of granting permission or approval to access certain resources, perform specific actions, or carry out transactions within a system, application, or network. In the context of online payments and financial transactions, authorization refers to the approval granted by a financial institution (such as a bank) to proceed with a payment or transaction. This approval confirms that the necessary funds are available in the cardholder's account and that the transaction is valid.
Sale
A "sale" in the context of payments refers to a transaction where goods or services are exchanged for payment.
Void
"void" refers to the cancellation or nullification of a payment transaction after it has been authorized but before it is completed or settled. A voided transaction prevents the transfer of funds from the customer's account to the merchant's account, effectively reversing the authorization. Common reasons for voiding a transaction include customer changes of mind, incorrect payment details, or suspicion of fraud. It's important to initiate a void before settlement to ensure that the payment is effectively canceled.
Capture
"capture" refers to the act of finalizing and completing a previously authorized transaction. After a payment has been authorized (typically during the checkout process), the capture process confirms the transaction and flags the transaction for settlement. This step signifies the successful completion of a purchase or payment. It's important to note that the capture process usually follows the authorization process and is a crucial step in the payment lifecycle.
Refund
A "refund" is the process of returning funds to a customer after a payment has been completed. It occurs when a customer requests a reimbursement for a purchase they made. Refunds can be initiated for various reasons, such as product returns, order cancellations, or billing errors. The refunded amount is typically credited back to the customer's original payment method, reversing the transaction and restoring the customer's financial balance. The refund process is an essential part of customer service and ensures fair and transparent transactions.
Merchant Plug in (MPI)
MPI is a crucial component in the authentication process for secure online transactions in the context of 3D Secure technology. It acts as a bridge between a merchant's online store and the card issuer's authentication system. When a customer initiates a payment, the MPI facilitates the exchange of data, including verifying the customer's identity through additional security measures like one-time passwords or biometric verification. MPI helps enhance payment security, reduce fraud, and provide customers with a safer online shopping experience by adding an extra layer of authentication before completing a transaction.
Tokenization
Tokenization is a data security technique used in payment processing to enhance the protection of sensitive information. It involves replacing sensitive data, such as credit card numbers, with a unique identifier called a "token." This token is meaningless and unrelated to the actual sensitive data, making it useless for potential hackers. When a customer makes a payment, the token is used in the transaction process instead of the original card details. Tokenization helps reduce the risk of data breaches and fraud since the actual sensitive information is stored securely by the payment processor, while merchants only handle the tokens. This technology enhances both customer security and merchant compliance with data protection regulations.
Directory Server (DS)
Directory Server (DS) is a pivotal component that securely manages authentication data, facilitating the exchange of contextual transaction information between the merchant, cardholder, Access Control Server (ACS), and Issuer. By aiding in the selection of appropriate authentication methods and enhancing transaction security, the DS contributes to a streamlined and secure online payment experience, reducing friction for genuine transactions and bolstering protection against fraud.
Authorization Control Server (ACS)
An Authorization Control Server (ACS) is a crucial element within the 3D Secure 2 (3DS2) framework for online payment security. It acts as an intermediary between the merchant, the cardholder, and the Issuer (the cardholder's bank) during the payment authentication process. The ACS assesses the risk level of a transaction based on contextual data and triggers appropriate authentication methods, such as one-time passwords or biometric verification, to ensure secure and trusted transactions. By facilitating real-time communication and risk analysis, the ACS enhances transaction security and contributes to a seamless and protected online shopping experience.
Device Fingerprint
A device fingerprint is a unique identifier generated from various attributes and characteristics of a user's device, such as their computer, smartphone, or tablet. It is used as a security measure to recognize and verify the device when it connects to online services or platforms. Device fingerprinting helps detect potential fraud, unauthorized access, or suspicious activities by comparing the current fingerprint with previous records. It contributes to enhancing online security and protecting user accounts and data from unauthorized access and fraudulent activities.
Enrolment
Enrollment refers to the process of registering or signing up for a service, program, or system, often involving the provision of personal information and the creation of a user account. In the context of online payments and security, enrollment might involve a user registering their payment card for 3D Secure authentication, where they provide necessary information to verify their identity during future transactions. Enrolment plays a crucial role in establishing a secure and trusted relationship between users and the service, ensuring that authorized individuals can access and use the features or benefits offered.
Challenge Request
A challenge request is a security measure commonly used in authentication processes, especially in online payment systems like 3D Secure. When a challenge request is triggered, the system prompts the user to provide additional verification or credentials beyond the initial authentication step. This could involve entering a one-time password (OTP), providing a fingerprint, or other forms of biometric verification. Challenge requests are used to ensure the legitimacy of a user and transaction, adding an extra layer of security and reducing the risk of unauthorized access or fraud.
Frictionless Flow
A frictionless flow refers to a seamless and streamlined process that minimizes obstacles or hurdles, ensuring a smooth and efficient experience for users. In the context of online payments, a frictionless flow aims to simplify the transaction process, allowing users to complete their purchases with ease and minimal interruptions. Techniques such as risk assessment, authentication behind the scenes, and pre-approved transactions contribute to a frictionless flow, enhancing user satisfaction and encouraging successful transactions while maintaining security and trust.
Fraud Monitoring
Fraud monitoring involves continuous surveillance and analysis of transactions, activities, and user behavior to detect and prevent fraudulent or suspicious actions. In the realm of online payments, fraud monitoring systems use advanced algorithms and data analysis to identify unusual patterns, anomalies, or behaviors that could indicate potential fraud. When suspicious activity is detected, the system may trigger alerts for further investigation or take automated actions, such as blocking transactions or requiring additional authentication. Fraud monitoring plays a crucial role in maintaining the security of payment systems and safeguarding against unauthorized or fraudulent transactions.
Merchant Category Code (MCC)
A Merchant Category Code (MCC) is a four-digit code assigned to businesses by credit card networks, such as Visa, MasterCard, and others. The MCC categorizes the type of products or services a merchant offers, helping to classify and track transactions. It provides information about the nature of the business, which is used for various purposes, including financial reporting, transaction analysis, and fraud detection. The MCC assists payment processors, card issuers, and regulatory bodies in understanding spending patterns, ensuring accurate categorization of transactions, and applying specific rules or benefits associated with certain merchant types.
Chargeback
A chargeback is a consumer protection mechanism that allows a cardholder to dispute a credit card transaction and request a refund directly from the card issuer. When a cardholder believes there has been an unauthorized or fraudulent charge, a billing error, or a problem with the purchased product or service, they can initiate a chargeback. The card issuer then investigates the claim and, if found valid, reverses the transaction, effectively refunding the cardholder's money. Chargebacks serve as a safety net for consumers, helping them recover funds and resolve issues with merchants, but they also have implications for merchants, who may be required to provide evidence of the transaction's legitimacy.
Recurring Payments
Recurring payments refer to a billing arrangement where a customer authorizes a merchant to automatically charge their payment method at specified intervals for ongoing products or services. This automated payment schedule is commonly used for subscriptions, memberships, utilities, and other services that require regular payments. Recurring payments provide convenience for both customers and merchants, as they eliminate the need for manual payments each time a bill is due. However, customers need to ensure sufficient funds are available, and merchants must deliver the promised goods or services consistently. It's important for both parties to understand the terms and cancellation procedures associated with recurring payment agreements.
E-commerce Transactions
E-commerce transactions refer to the buying and selling of goods or services over the internet. In these digital transactions, customers browse online stores, select products, and complete purchases using electronic payment methods, such as credit cards, digital wallets, or online banking. E-commerce transactions encompass a wide range of activities, from retail shopping to booking services, and can take place on various platforms, including websites, mobile apps, and social media. Security measures, such as encryption and authentication, play a crucial role in safeguarding sensitive information during e-commerce transactions, ensuring a safe and convenient shopping experience for consumers.
PCI-DSS
PCI DSS (Payment Card Industry Data Security Standard) is a set of security rules designed to protect payment card data during transactions. It's crucial for merchants to follow these standards to prevent data breaches and ensure customer card information remains secure. Compliance involves maintaining a secure environment, encryption, and regular security assessments. Adhering to PCI DSS safeguards your business and customers from potential risks and fraud.
Acquirer Reference Number (ARN)
The Acquirer Reference Number (ARN) is a unique code assigned to each credit card transaction by the acquiring bank. It serves as a tracking identifier for transactions as they move through the payment system. Merchants use the ARN to communicate with the bank about specific transactions, such as inquiries, refunds, or chargebacks. It's a vital tool for resolving transaction-related issues and maintaining clear records of payment activities.
RRN
The Retrieval Reference Number (RRN) is a distinct code assigned to individual credit card transactions by issuing bank. It acts as a reference point for tracking and retrieving transaction details. Merchants use the RRN to address transaction-related inquiries, refunds, or disputes with the cardholder's bank. This unique identifier helps maintain accurate records and facilitates efficient communication between merchants and banks for resolving transaction issues.
Settlement
Settlement refers to the finalization of a transaction in which funds are transferred between a customer's account and a merchant's account, completing the payment process. It involves the authorization and capture of funds, confirming the successful completion of a purchase. Settlement ensures that merchants receive payment for goods or services provided, while customers' accounts are debited accordingly. This step is essential for accurate financial reconciliation and ensuring the proper flow of funds within the payment ecosystem.
BIN
BIN, or Bank Identification Number, is the initial set of digits in a credit card number. It uniquely identifies the issuing bank or financial institution and helps categorize the type of card, such as debit, credit, prepaid, or gift. BINs play a role in fraud prevention, transaction routing, and verifying card authenticity. They assist merchants and payment processors in correctly processing and routing transactions to the appropriate bank or network for authorization and settlement.


---

## Integration Types

**URL:** https://developer.powertranz.com/docs/integration-types  
**Path:** `/docs/integration-types`

Powertranz supports two primary integration methods. The table below summarizes and compares SPI and FPI.
Type of     Integration
When it is suitable to use
SPI (Simple Payment Integration)
You can quickly integrate 3D Secure functionality to your checkout page by utilizing SPI.
SPI orchestrates all redirects and calls to necessary endpoints on your behalf and returns 3DS2 authentication results to your call back endpoint
To elaborate more, the successful response received to your first SPI request contains an HTML Form accompanied by JavaScript code that does the magic . You give control to SPI processing by injecting this code into an iFrame which resides within the cardholder's browser to initiate the subsequent steps.
This code populates hidden form fields with required data and then submits the form to other endpoints to continue the process.
All redirects happen in the background and interactions between cardholder browser will be managed by SPI.
If authentication is successful, you will receive the response on your application.
FPI (Full Payment Integration)
You have more control over user experience while performing 3DS2 authentication if you choose FPI as integration type.
You should collect required information from cardholder browser and submit it part of your request. Once you receive the response, you should call next endpoints based on FPI documentation and continue the process to finalize the authentication.
📘
Note !
The SPI integration is required for hosted payment page and Kount integration, regardless of whether it is 3DS or non-3DS. For non-3DS integration without hosted pages or Kount, the FPI non-3DS integration should be employed, as there is no need for browser redirections in these scenarios.

### Tables

| Type of     Integration | When it is suitable to use |
| --- | --- |
| SPI (Simple Payment Integration) | You can quickly integrate 3D Secure functionality to your checkout page by utilizing SPI.SPI orchestrates all redirects and calls to necessary endpoints on your behalf and returns 3DS2 authentication results to your call back endpointTo elaborate more, the successful response received to your first SPI request contains an HTML Form accompanied by JavaScript code that does the magic . You give control to SPI processing by injecting this code into an iFrame which resides within the cardholder's browser to initiate the subsequent steps.This code populates hidden form fields with required data and then submits the form to other endpoints to continue the process.All redirects happen in the background and interactions between cardholder browser will be managed by SPI.If authentication is successful, you will receive the response on your application. |
| FPI (Full Payment Integration) | You have more control over user experience while performing 3DS2 authentication if you choose FPI as integration type.You should collect required information from cardholder browser and submit it part of your request. Once you receive the response, you should call next endpoints based on FPI documentation and continue the process to finalize the authentication. |


---

## ISO8583 Response Codes

**URL:** https://developer.powertranz.com/docs/iso8583-response-codes  
**Path:** `/docs/iso8583-response-codes`

The ISO 8583 response code is returned in the IsoResponseCode response parameter following payment completion or an FPI authorization or sale. These codes represent the outcome of the financial transaction and are assigned in most cases by the issuing bank but can also be returned by the acquirer or the card network (e.g., Visa, Mastercard). Powertranz will not decline a financial authorization.
The specific response codes can vary depending on the implementation and the financial institution involved, but some common examples of ISO 8583 response codes include:
00: Approved or Completed Successfully
05: Do Not Honor
12: Invalid Transaction
51: Insufficient Funds
54: Expired Card
57: Transaction Not Permitted to Cardholder
91: Issuer Unavailable
Each code has a specific meaning and guides the next steps to be taken by the involved parties. For example, an "Approved" code (00) indicates that the transaction was successful, while a "Refer to Card Issuer" code (01) suggests that the merchant should contact the card issuer to determine why the decline was returned. The below table shows possible response codes and their description returned for
payment
transaction.
Financial Transaction ISO Response Codes
Response Code
Description
00
Approved
01
Refer to issuer
02
Refer to issuer (special)
03
Invalid merchant
04
Pick-up card
05
Do not honor
06
Error
07
Pick-up card (special)
08
Honor with identification
09
Request in progress
10
Approved for partial amount
11
VIP Approval
12
Invalid transaction
13
Invalid amount
14
Card number does not exist
15
No such issuer
16
Approved, update track 3
17
Customer cancellation
18
Customer dispute
19
Re-enter transaction
20
Invalid response
21
No action taken (no match)
22
Suspected malfunction
23
Unacceptable transaction fee
24
File update not supported by receiver
25
Unable to locate record
26
Duplicate file update record
27
File update field edit error
28
File temporarily unavailable
29
File update not successful
30
Format error
31
Issuer sign-off
32
Completed partially
33
Expired card
34
Suspected fraud
35
Card acceptor contact acquirer
36
Restricted card
37
Card acceptor call acquirer
38
Allowable PIN tries exceeded
39
No credit account
40
Function not supported
41
Pick-up card (lost card)
42
No universal account
43
Pick-up card (stolen card)
44
No investment account
51
Not sufficient funds
52
No checking account
53
No savings account
54
Expired card
55
Incorrect PIN
56
No card record
57
Transaction not permitted to card
58
Transaction not permitted to card
59
Suspected fraud
60
Card acceptor contact acquirer
61
Exceeds withdrawal limit
62
Restricted card
63
Security violation
64
Original amount incorrect
65
Activity count exceeded
66
Card acceptor call acquirer
67
Card pick up at ATM
68
Response received too late
75
Too many wrong PIN tries
76
Previous message not found
77
Data does not match original message
80
Invalid date
81
Cryptographic error in PIN
82
Incorrect CVV (Visa/Amex), Policy (MC)
83
Unable to verify PIN (Visa/Amex), Fraud/Security (MC)
84
Invalid authorization life cycle
85
No reason to decline
86
PIN validation not possible
88
Cryptographic failure
89
Authentication failure
90
Cutoff is in process
91
Issuer or switch inoperative
92
No routing path
93
Violation of law
94
Duplicate transmission
95
Reconcile error
96
System malfunction
97
Format Error
98
Host Unreachable
99
Errored Transaction
N0
Force STIP
N3
Cash Service Not Available
N4
Cash request exceeds issuer limit
N7
Decline for CVV2 failure
P2
Invalid biller information
P5
PIN Change Unblock Declined
P6
Unsafe PIN
XA
Forward to issuer
XD
Forward to issuer

### Tables

| Response Code | Description |
| --- | --- |
| 00 | Approved |
| 01 | Refer to issuer |
| 02 | Refer to issuer (special) |
| 03 | Invalid merchant |
| 04 | Pick-up card |
| 05 | Do not honor |
| 06 | Error |
| 07 | Pick-up card (special) |
| 08 | Honor with identification |
| 09 | Request in progress |
| 10 | Approved for partial amount |
| 11 | VIP Approval |
| 12 | Invalid transaction |
| 13 | Invalid amount |
| 14 | Card number does not exist |
| 15 | No such issuer |
| 16 | Approved, update track 3 |
| 17 | Customer cancellation |
| 18 | Customer dispute |
| 19 | Re-enter transaction |
| 20 | Invalid response |
| 21 | No action taken (no match) |
| 22 | Suspected malfunction |
| 23 | Unacceptable transaction fee |
| 24 | File update not supported by receiver |
| 25 | Unable to locate record |
| 26 | Duplicate file update record |
| 27 | File update field edit error |
| 28 | File temporarily unavailable |
| 29 | File update not successful |
| 30 | Format error |
| 31 | Issuer sign-off |
| 32 | Completed partially |
| 33 | Expired card |
| 34 | Suspected fraud |
| 35 | Card acceptor contact acquirer |
| 36 | Restricted card |
| 37 | Card acceptor call acquirer |
| 38 | Allowable PIN tries exceeded |
| 39 | No credit account |
| 40 | Function not supported |
| 41 | Pick-up card (lost card) |
| 42 | No universal account |
| 43 | Pick-up card (stolen card) |
| 44 | No investment account |
| 51 | Not sufficient funds |
| 52 | No checking account |
| 53 | No savings account |
| 54 | Expired card |
| 55 | Incorrect PIN |
| 56 | No card record |
| 57 | Transaction not permitted to card |
| 58 | Transaction not permitted to card |
| 59 | Suspected fraud |
| 60 | Card acceptor contact acquirer |
| 61 | Exceeds withdrawal limit |
| 62 | Restricted card |
| 63 | Security violation |
| 64 | Original amount incorrect |
| 65 | Activity count exceeded |
| 66 | Card acceptor call acquirer |
| 67 | Card pick up at ATM |
| 68 | Response received too late |
| 75 | Too many wrong PIN tries |
| 76 | Previous message not found |
| 77 | Data does not match original message |
| 80 | Invalid date |
| 81 | Cryptographic error in PIN |
| 82 | Incorrect CVV (Visa/Amex), Policy (MC) |
| 83 | Unable to verify PIN (Visa/Amex), Fraud/Security (MC) |
| 84 | Invalid authorization life cycle |
| 85 | No reason to decline |
| 86 | PIN validation not possible |
| 88 | Cryptographic failure |
| 89 | Authentication failure |
| 90 | Cutoff is in process |
| 91 | Issuer or switch inoperative |
| 92 | No routing path |
| 93 | Violation of law |
| 94 | Duplicate transmission |
| 95 | Reconcile error |
| 96 | System malfunction |
| 97 | Format Error |
| 98 | Host Unreachable |
| 99 | Errored Transaction |
| N0 | Force STIP |
| N3 | Cash Service Not Available |
| N4 | Cash request exceeds issuer limit |
| N7 | Decline for CVV2 failure |
| P2 | Invalid biller information |
| P5 | PIN Change Unblock Declined |
| P6 | Unsafe PIN |
| XA | Forward to issuer |
| XD | Forward to issuer |


---

## IsoResponseCode

**URL:** https://developer.powertranz.com/docs/isoresponsecode  
**Path:** `/docs/isoresponsecode`

(RiskManagement.IsoResponseCode)


---

## Kount

**URL:** https://developer.powertranz.com/docs/kount  
**Path:** `/docs/kount`

The Powertranz Fraud Control service main component uses a highly rated fraud scoring engine/service called Kount™
(third-party solution & partner). The Kount service provides an additional layer of fraud prevention by using data from
the payment that initiates the payment to conduct real time analysis on the transaction and to return a fraud response
code and score used to identify the level of fraud risk for the transaction
Kount supports two risk assessment approaches – the Persona Score and the newer Omniscore.
Persona Score
“A Persona is created from a combination of data elements received for a transaction or group of transactions. Each
transaction is examined against Kount’s entire customer base of transactional data in search of linked data elements,
allowing for the creation of a Persona as a unique, identifiable entity.
A given Persona lasts for 14 days, during which time the transaction will be continuously reevaluated to identify
additional risk.”
https://support.kount.com/hc/en-us/articles/360045237952-Persona-Technology-and-Persona-Score-Usage
📘
Note !
Persona Score – 1 to 99. The higher the score the higher the risk.
Omniscore
“Omniscore is a transaction safety rating that can be used in rule creation and during the manual review process to
determine the disposition of an order (approve, decline, review). It is the output of Kount’s next-generation AI model
analyzing hundreds of millions of transactions—their outcomes (including approvals, declines, chargebacks, refunds,
etc.) and their real-time linkages and patterns. The AI weighs the risk of fraud against the value of the customer and
provides an evaluation (approximating an experienced human fraud analyst) in the form of a score which helps identify
good customers, bad customers, and fraudsters.”
https://support.kount.com/hc/en-us/articles/360045236712-Omniscore-Overview
📘
Note !
Omniscore – 1 to 99. The higher the score the lower the risk.


---

## Liability Shift for Financial Transactions

**URL:** https://developer.powertranz.com/docs/liability-shift  
**Path:** `/docs/liability-shift`

Liability shift holds significant importance within the framework of 3D Secure 2 (3DS2) authentication, impacting how financial responsibility is assigned for certain types of fraudulent online transactions. In essence, liability shift determines whether the merchant or the card issuer assumes the financial burden in cases of fraud. Please
When transactions are effectively authenticated, you stand to benefit from the liability shift for certain MCC codes. It means you're less exposed to the financial repercussions of certain fraudulent chargebacks. This adds a layer of security to your business, reducing potential financial strain arising from unauthorized transactions
Below tables show the conditions when liability of a fraudulent transaction shifts to issuer.
MasterCard
ECI
CAVV
3DS Status
Description
Liability Shift
02
Present
Y
Authentication successful by issuer
Yes (for certain MCC codes) *
01
Present
A
Network stepped in for the authentication because issuer was not participating
Yes(for certain MCC codes)*
00
Not Present
N
Authentication failed
Not authenticated
Transaction denied
No
00
Not Present
U
Authentication could not be performed
Technical or other Problem
No
00
Not Present
R
Authentication rejected
No
VISA & AMEX
ECI
CAVV
3DS Status
Description
Liability Shift
05
Present
Y
Authentication successful by issuer
Yes (for certain MCC codes)*
06
Present
A
Network stepped in for the authentication because issuer was not participating
Yes (for certain MCC codes)*
07
Not Present
N
Authentication failed
Not authenticated
Transaction denied
No
07
Not Present
U
Authentication could not be performed
Technical or other Problem
No
07
Not Present
R
Authentication rejected
No
🚧
Good to know !
*Protection from 3DS2 Liability shift does not apply all scenario conditions. For VISA, if a merchant is in "Fraud Monitoring Program" they can still be found liable for disputes.
Please contact your acquiring bank for any questions related to chargebacks and liability shift.

### Tables

| ECI | CAVV | 3DS Status | Description | Liability Shift |
| --- | --- | --- | --- | --- |
| 02 | Present | Y | Authentication successful by issuer | Yes (for certain MCC codes) * |
| 01 | Present | A | Network stepped in for the authentication because issuer was not participating | Yes(for certain MCC codes)* |
| 00 | Not Present | N | Authentication failedNot authenticatedTransaction denied | No |
| 00 | Not Present | U | Authentication could not be performedTechnical or other Problem | No |
| 00 | Not Present | R | Authentication rejected | No |

| ECI | CAVV | 3DS Status | Description | Liability Shift |
| --- | --- | --- | --- | --- |
| 05 | Present | Y | Authentication successful by issuer | Yes (for certain MCC codes)* |
| 06 | Present | A | Network stepped in for the authentication because issuer was not participating | Yes (for certain MCC codes)* |
| 07 | Not Present | N | Authentication failedNot authenticatedTransaction denied | No |
| 07 | Not Present | U | Authentication could not be performedTechnical or other Problem | No |
| 07 | Not Present | R | Authentication rejected | No |


---

## Maintenance Notice

**URL:** https://developer.powertranz.com/docs/maintenance-notice  
**Path:** `/docs/maintenance-notice`

Powertranz Technical Changes Effective July 14th 2025


---

## Merchant Managed Recurring Payments

**URL:** https://developer.powertranz.com/docs/merchant-managed-recurring-payments  
**Path:** `/docs/merchant-managed-recurring-payments`

Implementing this option means the merchant will send all transactions when payment is required using the RecurringInitial and Recurring parameters. There is no schedule stored in Powertranz and there are no notifications as the recurrences are handled by the merchant.
Implementing Merchant Managed Recurring
The initial transaction to start the schedule whether merchant or Powertranz managed can be 3DS authenticated using the SPI /auth or /sale endpoints but the subsequent transactions are processed as non-3DS and would typically use the FPI /sale endpoint as the cardholder is not present.
A merchant managed recurring transaction has the same requirements as a standard auth or sale but there is an additional parameter to set for both initial and subsequent recurring transactions.
RecurringInitial
to be set to true for the first transaction in the recurring schedule. When this is set to true, optionally the Recurring object can also be included to indicate the start, expiry dates and frequency. If included for merchant managed recurring, the
Managed
parameter must be set to false.
Recurring
to be set to true for subsequent recurring transactions.
Recurring Object
JSON
"Recurring": {
"Managed": false, //always set to false for merchant managed recurring
"StartDate":"2024-06-01", //date of the first requested occurrence
"ExpiryDate":"2024-12-01", //date that the recurring cycle will be cancelled
"Frequency": "M" //intended frequency (D,W,F,M,B,Q,S,Y)
}
Sample Requests
Here is an example of the body for a merchant managed initial recurring transaction
JSON
{
"TransactionIdentifier": "{{$guid}}",//GUID needs to be unique example:40511888-ad35-4bba-8dcb-214f493e185c
"TotalAmount": 1,
"CurrencyCode": "840", //Numeric currency code (ISO 4217). 840 = USD
"ThreeDSecure": true,
"RecurringInitial":true,
"Source": {
"CardPan": "4012000000020006", //Test card
"CardCvv": "323",
"CardExpiration": "2310",
"CardholderName": "John Doe"
},
"OrderIdentifier": "INT-{{$guid}}-Orc",
"AddressMatch": false,
"ExtendedData": {
"ThreeDSecure": {
"ChallengeWindowSize": 4,
"ChallengeIndicator": "01"
},
"MerchantResponseUrl": "{{MERCHANT_URL}}" //Please use a valid URL. PowerTranz's servers will send
//a response to the merchant response url. It's a callback URL.
}
}
Here is an example of the body for a merchant managed subsequent recurring transaction
JSON
{
"TransactionIdentifier": "{{$guid}}",//GUID needs to be unique example:40511888-ad35-4bba-8dcb-214f493e185c
"TotalAmount": 1,
"CurrencyCode": "840", //Numeric currency code (ISO 4217). 840 = USD
"ThreeDSecure": false,
"Recurring":true,
"Source": {
"Token":"3199bdzd3hc2fardvoinksxmrjfrslyfbkum29nw9n3p9tzc5m"
},
"OrderIdentifier": "INT-{{$guid}}-Orc"
}

### Code Examples

```
"Recurring": {
        "Managed": false, //always set to false for merchant managed recurring
				"StartDate":"2024-06-01", //date of the first requested occurrence
				"ExpiryDate":"2024-12-01", //date that the recurring cycle will be cancelled
        "Frequency": "M" //intended frequency (D,W,F,M,B,Q,S,Y)
    }
```

```
"Recurring": {
        "Managed": false, //always set to false for merchant managed recurring
				"StartDate":"2024-06-01", //date of the first requested occurrence
				"ExpiryDate":"2024-12-01", //date that the recurring cycle will be cancelled
        "Frequency": "M" //intended frequency (D,W,F,M,B,Q,S,Y)
    }
```

```
{
    "TransactionIdentifier": "{{$guid}}",//GUID needs to be unique example:40511888-ad35-4bba-8dcb-214f493e185c
    "TotalAmount": 1,
    "CurrencyCode": "840", //Numeric currency code (ISO 4217). 840 = USD 
    "ThreeDSecure": true,
  	"RecurringInitial":true,
    "Source": {
        "CardPan": "4012000000020006", //Test card
        "CardCvv": "323",
        "CardExpiration": "2310",
        "CardholderName": "John Doe"
    },
    "OrderIdentifier": "INT-{{$guid}}-Orc",
    "AddressMatch": false,
    "ExtendedData": {
        "ThreeDSecure": {
            "ChallengeWindowSize": 4,
            "ChallengeIndicator": "01"
        },
      
        "MerchantResponseUrl": "{{MERCHANT_URL}}" //Please use a valid URL. PowerTranz's servers will send 
          //a response to the merchant response url. It's a callback URL.
    }
}
```

```
{
    "TransactionIdentifier": "{{$guid}}",//GUID needs to be unique example:40511888-ad35-4bba-8dcb-214f493e185c
    "TotalAmount": 1,
    "CurrencyCode": "840", //Numeric currency code (ISO 4217). 840 = USD 
    "ThreeDSecure": true,
  	"RecurringInitial":true,
    "Source": {
        "CardPan": "4012000000020006", //Test card
        "CardCvv": "323",
        "CardExpiration": "2310",
        "CardholderName": "John Doe"
    },
    "OrderIdentifier": "INT-{{$guid}}-Orc",
    "AddressMatch": false,
    "ExtendedData": {
        "ThreeDSecure": {
            "ChallengeWindowSize": 4,
            "ChallengeIndicator": "01"
        },
      
        "MerchantResponseUrl": "{{MERCHANT_URL}}" //Please use a valid URL. PowerTranz's servers will send 
          //a response to the merchant response url. It's a callback URL.
    }
}
```

```
{
    "TransactionIdentifier": "{{$guid}}",//GUID needs to be unique example:40511888-ad35-4bba-8dcb-214f493e185c
    "TotalAmount": 1,
    "CurrencyCode": "840", //Numeric currency code (ISO 4217). 840 = USD 
    "ThreeDSecure": false,
  	"Recurring":true,
    "Source": {
        "Token":"3199bdzd3hc2fardvoinksxmrjfrslyfbkum29nw9n3p9tzc5m"
    },
    "OrderIdentifier": "INT-{{$guid}}-Orc"
    
}
```

```
{
    "TransactionIdentifier": "{{$guid}}",//GUID needs to be unique example:40511888-ad35-4bba-8dcb-214f493e185c
    "TotalAmount": 1,
    "CurrencyCode": "840", //Numeric currency code (ISO 4217). 840 = USD 
    "ThreeDSecure": false,
  	"Recurring":true,
    "Source": {
        "Token":"3199bdzd3hc2fardvoinksxmrjfrslyfbkum29nw9n3p9tzc5m"
    },
    "OrderIdentifier": "INT-{{$guid}}-Orc"
    
}
```


---

## Merchant Tokenization

**URL:** https://developer.powertranz.com/docs/merchant-tokenization  
**Path:** `/docs/merchant-tokenization`

Merchant tokenization involves substituting sensitive payment data, specifically credit or debit card numbers, with tokens on the merchant's side of the transaction.
The token is used for various purposes within the merchant's environment, such as processing transactions, storing customer profiles, and managing recurring payments.


---

## Merchant Tokenization with Powertranz

**URL:** https://developer.powertranz.com/docs/merchant-tokenization-with-powertranz  
**Path:** `/docs/merchant-tokenization-with-powertranz`

By utilizing the "/RiskMgmt" endpoint, you can tokenize a card (PAN) by setting the Tokenize flag to true in your request message. This enables you to securely retain the PAN token within your system.  Later, you can use this "PanToken" to send Authentication (3DS2) or Financial (Payment) requests to Powertranz without sending expiry date or CVV2 values. This is suitable for use cases such as Recurring Billing, Guest Checkout, Adding a Card to digital wallet or situations where your business necessitates the storage of a distinct identifier for customer payment methods.
This is a sample response object returned from "/RiskMgmt" endpoint.
JSON
{
"TransactionType": 8,
"Approved": false,
"TransactionIdentifier": "5791c8b1-ec5b-4827-93dd-d3bb00c79d72",
"TotalAmount": 0.00,
"CurrencyCode": "840",
"CardBrand": "Visa",
"IsoResponseCode": "TK0",
"ResponseMessage": "Tokenize complete",
"PanToken": "3199bdzd3hc2fardvoinksxmrjfrslyfbkum29nw9n3p9tzc5m",
"ExternalIdentifier": "V-102-100-1 NF Frictionless, Status=Y",
"OrderIdentifier": "STF-638267527120457060 (tok-2)"
}
📘
Good to Know !
You can use "/RiskMgmt" endpoint to Tokenize and perform 3DS2 authentication in a single request. To do this, you should set Tokenize and ThreeDSecure flag to True.
As default configuration for merchants, Powertranz will not return a PanToken on responses returned from financial endpoints (auth/sale). If you prefer to receive PanToken in such cases, please contact the Powertranz support team".
🚧
Note !
If the card expires, you should send a new Risk Management tokenization request to update the PanToken within your systems.
While tokens can be returned with a financial authorization, tokenization is a function of Risk Managed and this endpoint must be used to update and request new tokens when expiry dates change.
CVV2 values are not to be stored by anyone involved in the payment process due to PCI compliance. If using a PanToken in a subsequent payment request, you have the option to prompt the cardholder to enter the CVV2 value on checkout.

### Code Examples

```
{
  "TransactionType": 8,
  "Approved": false,
  "TransactionIdentifier": "5791c8b1-ec5b-4827-93dd-d3bb00c79d72",
  "TotalAmount": 0.00,
  "CurrencyCode": "840",
  "CardBrand": "Visa",
  "IsoResponseCode": "TK0",
  "ResponseMessage": "Tokenize complete",
  "PanToken": "3199bdzd3hc2fardvoinksxmrjfrslyfbkum29nw9n3p9tzc5m",
  "ExternalIdentifier": "V-102-100-1 NF Frictionless, Status=Y",
  "OrderIdentifier": "STF-638267527120457060 (tok-2)"
}
```

```
{
  "TransactionType": 8,
  "Approved": false,
  "TransactionIdentifier": "5791c8b1-ec5b-4827-93dd-d3bb00c79d72",
  "TotalAmount": 0.00,
  "CurrencyCode": "840",
  "CardBrand": "Visa",
  "IsoResponseCode": "TK0",
  "ResponseMessage": "Tokenize complete",
  "PanToken": "3199bdzd3hc2fardvoinksxmrjfrslyfbkum29nw9n3p9tzc5m",
  "ExternalIdentifier": "V-102-100-1 NF Frictionless, Status=Y",
  "OrderIdentifier": "STF-638267527120457060 (tok-2)"
}
```


---

## NPA support in Powertranz

**URL:** https://developer.powertranz.com/docs/npa-support-in-powertranz  
**Path:** `/docs/npa-support-in-powertranz`

Powertranz allows merchants to perform NPA transaction by calling "/RiskMgmt" endpoint and setting proper values in the request.
If you want to perform NPA, for example add a card to a Wallet application, you should consider sending below values in your request message to "/RiskMgmt".
JSON
"TotalAmount": 0.0,
"ChallengeIndicator": "04",
"AuthenticationIndicator": "04",
"MessageCategory": "02" (MessageCategory will default to 02 if TotalAmount is 0 or not sent)
📘
Good to know !
You can use Tokenization with NPA.

### Code Examples

```
"TotalAmount": 0.0,  
"ChallengeIndicator": "04",  
"AuthenticationIndicator": "04",  
"MessageCategory": "02" (MessageCategory will default to 02 if TotalAmount is 0 or not sent)
```

```
"TotalAmount": 0.0,  
"ChallengeIndicator": "04",  
"AuthenticationIndicator": "04",  
"MessageCategory": "02" (MessageCategory will default to 02 if TotalAmount is 0 or not sent)
```


---

## NPA Transaction

**URL:** https://developer.powertranz.com/docs/npa-transaction  
**Path:** `/docs/npa-transaction`

The 3DS2 protocol enables cardholder authentication using its infrastructure without the need for an actual financial transaction. These kinds of transactions are known as Non-Payment Authentications (NPA). Here are some use cases :
Account Management:
When a cardholder accesses their account or profile on a merchant's website or app for non-payment purposes, such as updating personal information, changing settings, or managing preferences. This could include activities like updating contact details or changing passwords.
Adding a Card to Wallet:
When a cardholder adds a payment card to a digital wallet for purposes other than making a payment. For instance, adding a card to access loyalty programs, store membership cards, or other non-payment-related features.
Beneficiary Account Setup:
In scenarios where a cardholder sets up or manages beneficiary accounts, like linking external accounts for fund transfers or setting up direct deposits for purposes other than a payment transaction.
Profile Management:
Activities related to managing user profiles within an app or website, such as updating preferences, communication settings, or personalization options.
Document Verification:
For non-payment purposes, like verifying identity or submitting documents for proof or compliance, which might be required as part of account verification or regulatory requirements.
Non-Financial Transactions:
For interactions that involve non-financial actions, such as accessing transaction history, checking account balances, or reviewing statements.
Customer Support:
When cardholders engage with customer support or contact center services for non-payment-related inquiries or assistance.
Communication Preferences:
Managing communication preferences, such as opting in or out of promotional emails, notifications, or marketing materials.
NPA helps issuers and merchants distinguish between payment and non-payment scenarios, ensuring that the appropriate level of authentication and security is applied. By categorizing transactions in this manner, the 3DS2 protocol improves the overall security and user experience for cardholders engaging in various online interactions beyond payment transactions.


---

## Persona Exclusion

**URL:** https://developer.powertranz.com/docs/persona-exclusion  
**Path:** `/docs/persona-exclusion`

"Persona Exclusions" is a feature within Kount's Fraud Control system that allows users to exclude specific IP addresses, email addresses or billing addresses from the Persona risk assessment process. This can help fine-tune the risk assessment by excluding known entities that might be skewing the results or are determined to be safe.
Persona Exclusions tab under Fraud Control->Link Exclusions, excludes an IP or Email address from the Persona risk assessment.
Kount Portal - Persona Exclusion


---

## Powertranz Managed Recurring Transactions

**URL:** https://developer.powertranz.com/docs/powertranz-managed-recurring-transactions  
**Path:** `/docs/powertranz-managed-recurring-transactions`

To start a Powertranz managed recurring transaction, you should send an initial financial transaction flagged as recurring, along with a recurring schedule contained in the request.
On each  recurring cycle you will charge the cardholder the same amount as the initial amount and please note that
you can not change this amount once you setup a recurring transaction
.
Through this guide, “Recurring Schedule” refers to the full group of scheduled recurrences and “Recurring Cycle” refers to the instance of the recurrence (i.e. monthly or weekly attempt).
Setting up Powertranz Managed Recurring
To setup a recurring transaction you should either send  an “Authorization” request for start and recurrence in future or a “Sale” request for start on current date and recurrence in future.
To send the initial Auth or Sale request, you can use SPI or FPI endpoints along with 3DS, Fraud, HPP, Tokenization and other supported use cases.
Please note, subsequent recurrences in future process as a non-3DS sale transaction,  since the cardholder is not present  during the transaction .
Webhook URL
When you setup a recurring transaction by calling Powertranz APIs, you will receive a response to original API call on the Response URL as well as a “
notification
”.
This notification contains important information about financial transaction response for the cycle as well as information about schedule.
To receive this notification, you should implement another “Response URL” known as “
Webhook URL
”. You will receive notifications on the same Webhook URL for each recurrence as well, when PowerTranz initiates transactions on your behalf in future.
Before implementing recurring functionality, You should reach out to the Powertranz support team to enable the service and provide us with a webhook URL to receive notifications otherwise, you will receive an error for any Powertranz managed recurring requests.
📘
Note !
Both a successful (approved) real time financial transaction response and the webhook notification are required to consider the scheduled recurring setup successful. After a successful setup, all future recurrences will be processed as sale transactions.
If you receive a successful authorization response but no notification to the webhook URL, please contact
Powertranz Support
to check the status of the of the setup.
Recurring Object
You should pass the Recurring Object and set the
RecurringInitial
field to true to properly register a schedule for a Powertranz managed recurring transaction.
The Recurring object must be included and contain the four mandatory fields to indicate a Powertranz managed recurring request. Please have a look at the below example :
JSON
"Recurring": {
"Managed": true, //always set to true for Powertranz managed recurring
"StartDate":"2024-06-01", //date of the first requested occurrence
"ExpiryDate":"2024-12-01", //date that the recurring cycle will be cancelled
"Frequency": "M" //intended frequency (D,W,F,M,B,Q,S,Y)
}
Currently you can set frequency using one of the following cycles:
Daily(
D
), Weekly(
W
), Fortnightly (every two weeks)(
F
), Monthly(
M
), Bi-Monthly (every other month)(
B
), Quarterly (every three months)(
Q
), Semi-annually (every 6 months)(
S
) or Yearly(
Y
)
Depending on your agreement with cardholder and based on StartDate field :
If you intend to start charging cardholder today (StartDate is equal to today's date) then the initial recurring request is considered to be the first in the cycle and in this case the "Sale" endpoint must be used to setup the recurring transaction. Powertranz will send out a sale transaction to cardholder bank and if successful, will register a managed recurring transaction and send a notification. Your recurring setup is complete at this point.
If the StartDate is in the future, You should use “Auth”  endpoint. In this case the initial recurring request will be an authorization only (the day you setup recurring) and the first transaction in the cycle (the day first day you intend to charge your client) will be a “Sale” on the provided start date . Powertranz will send an authorization to cardholder bank and if successful, will register a managed recurring transaction and send a notification. Your recurring setup is complete at this point but to avoid cardholder confusion, you should send a void to release the hold on funds from customer account.
In both cases, if the initial transaction is declined, no notification will be sent and the recurring schedule will not be set up.
And finally, a recurring schedule will automatically be cancelled the day following the expiry date and no more recurrences will run. If the next execution date is the same as the defined expiry date then this will be the last execution.
Sample Request
Here is an example of the body of a request for a Powertranz managed recurring request to set up a monthly billing cycle beginning June 1, 2024 and running for one year with the final recurrence running on June 1, 2025.
JSON
{
"TransactionIdentifier": "{{$guid}}",//GUID needs to be unique example:40511888-ad35-4bba-8dcb-214f493e185c
"TotalAmount": 1,
"CurrencyCode": "840", //Numeric currency code (ISO 4217). 840 = USD
"ThreeDSecure": true,
"RecurringInitial":true,
"Source": {
"CardPan": "4012000000020006", //Test card
"CardCvv": "123",
"CardExpiration": "2512",
"CardholderName": "John Doe"
},
"OrderIdentifier": "INT-{{$guid}}-Orc",
"AddressMatch": false,
"ExtendedData": {
"Recurring":{
"Managed":true,
"StartDate":"20240601",
"ExpiryDate":"20250601",
"Frequency":"M"
},
"ThreeDSecure": {
"ChallengeWindowSize": 4,
"ChallengeIndicator": "01"
},
"MerchantResponseUrl": "{{MERCHANT_URL}}" //Please use a valid URL. PowerTranz's servers will send
//a response to the merchant response url. It's a callback URL.
}
}
Sample Recurring Notifications
Notification sample - StartDate is Current Date (sale endpoint)
Sample for successful recurring setup with StartDate as today's date. Note this also includes the payment response as this was the first transaction.
JSON
{
"PowerTranzId": "99990001",
"ResponseMessage": "Recurrence successful",
"ResponseCode": "R0",
"Cycle": 1,
"CycleDate": "20240903",
"AttemptDate": "20240903",
"Attempt": 1,
"NextExecutionDate": "20240910",
"ExpiryDate": "20241023",
"Active": true,
"Frequency": "W",
"InitialTransactionIdentifier": "02d87f82-b01b-4077-90a4-a18ab84a87e8",
"PaymentResponse": {
"TransactionType": 2,
"Approved": true,
"AuthorizationCode": "123456",
"TransactionIdentifier": "02d87f82-b01b-4077-90a4-a18ab84a87e8",
"TotalAmount": 1,
"CurrencyCode": "840",
"RRN": "424721415899",
"CardBrand": "Visa",
"IsoResponseCode": "00",
"ResponseMessage": "Transaction is approved",
"ExternalIdentifier": "My Managed Recurring",
"OrderIdentifier": "638562297798519003"
}
}
Notification sample - StartDate is Future Date (Auth endpoint)
Sample for successful recurring setup with StartDate as a future date. This confirms (along with the real time response) that the schedule will be set up.
JSON
{
"PowerTranzId": "99990001",
"ResponseMessage": "Managed recurring setup only",
"ResponseCode": "R1",
"Cycle": 0,
"Attempt": 0,
"NextExecutionDate": "20240904",
"ExpiryDate": "20240908",
"Active": true,
"Frequency": "D",
"InitialTransactionIdentifier": "46acdb9c-51ab-40d7-8aec-6d35fd0a4509"
}
Managing Recurring Transactions
Now that Powertranz managed transactions have been set up successfully, Powertranz runs a service daily that will pick up a recurrences scheduled to run that day unless the cycle or schedule is canceled.
Cancelling a Recurring Cycle - Powertranz Initiated
Powertranz will cancel a recurring cycle if too many declines are received. If a scheduled recurrence declines, Powertranz will attempt the transaction for the next four days. Once the fifth decline is received, the cycle will be skipped and will not run again until the next scheduled recurrence.
The exception to this is daily recurrences, where retries of a recurring cycle are not supported due to the frequency of the transactions. Daily recurrences will run each day as the next transaction in the cycle and will expire the day following the expiry date.
Cancelling a Recurring Schedule - Merchant Initiated
Merchants can cancel the recurring cycle at any time by sending a Recurring Cancellation request to the Management API. You will receive both a real time response as well as a notification to the webhook URL.
Endpoint:
<API Root>/api/admin/recurring/cancel
Sample Recurring Cancellation Request
JSON
{
"RecurringIdentifier": "a3bb76f4-8bcc-4155-a207-eb9448e9ffd4",
}
Sample Recurring Cancellation Response
JSON
{
"RecurringIdentifier": "a3bb76f4-8bcc-4155-a207-eb9448e9ffd4",
"RequestType": "CancelRecurring",
"IsoResponseCode": "R5",
"ResponseMessage": "Recurring canceled",
"RequestIdentifier": "a1600b83-c0e7-43d9-925c-18c082860ed4"
}
Sample Recurring Cancellation Notification
JSON
{
"PowerTranzId": "99990001",
"ResponseMessage": "Recurring canceled",
"ResponseCode": "R5",
"Cycle": 1,
"CycleDate": "20240831",
"AttemptDate": "20240831",
"Attempt": 1,
"ExpiryDate": "20250831",
"Active": false,
"Frequency": "W",
"InitialTransactionIdentifier": "a3bb76f4-8bcc-4155-a207-eb9448e9ffd4"
}
❗️
Important Note
After a Powertranz managed recurring schedule has been cancelled, it cannot be reactivated. A new schedule must be setup.

### Code Examples

```
"Recurring": {
        "Managed": true, //always set to true for Powertranz managed recurring
				"StartDate":"2024-06-01", //date of the first requested occurrence
				"ExpiryDate":"2024-12-01", //date that the recurring cycle will be cancelled
        "Frequency": "M" //intended frequency (D,W,F,M,B,Q,S,Y)
    }
```

```
"Recurring": {
        "Managed": true, //always set to true for Powertranz managed recurring
				"StartDate":"2024-06-01", //date of the first requested occurrence
				"ExpiryDate":"2024-12-01", //date that the recurring cycle will be cancelled
        "Frequency": "M" //intended frequency (D,W,F,M,B,Q,S,Y)
    }
```

```
{
    "TransactionIdentifier": "{{$guid}}",//GUID needs to be unique example:40511888-ad35-4bba-8dcb-214f493e185c
    "TotalAmount": 1,
    "CurrencyCode": "840", //Numeric currency code (ISO 4217). 840 = USD 
    "ThreeDSecure": true,
  	"RecurringInitial":true,
    "Source": {
        "CardPan": "4012000000020006", //Test card
        "CardCvv": "123",
        "CardExpiration": "2512",
        "CardholderName": "John Doe"
    },
    "OrderIdentifier": "INT-{{$guid}}-Orc",
    "AddressMatch": false,
    "ExtendedData": {
        "Recurring":{
          "Managed":true,
         	"StartDate":"20240601",
         	"ExpiryDate":"20250601",
        	"Frequency":"M"
      }, 
      	"ThreeDSecure": {
            "ChallengeWindowSize": 4,
            "ChallengeIndicator": "01"
        },
      
        "MerchantResponseUrl": "{{MERCHANT_URL}}" //Please use a valid URL. PowerTranz's servers will send 
          //a response to the merchant response url. It's a callback URL.
    }
}
```

```
{
    "TransactionIdentifier": "{{$guid}}",//GUID needs to be unique example:40511888-ad35-4bba-8dcb-214f493e185c
    "TotalAmount": 1,
    "CurrencyCode": "840", //Numeric currency code (ISO 4217). 840 = USD 
    "ThreeDSecure": true,
  	"RecurringInitial":true,
    "Source": {
        "CardPan": "4012000000020006", //Test card
        "CardCvv": "123",
        "CardExpiration": "2512",
        "CardholderName": "John Doe"
    },
    "OrderIdentifier": "INT-{{$guid}}-Orc",
    "AddressMatch": false,
    "ExtendedData": {
        "Recurring":{
          "Managed":true,
         	"StartDate":"20240601",
         	"ExpiryDate":"20250601",
        	"Frequency":"M"
      }, 
      	"ThreeDSecure": {
            "ChallengeWindowSize": 4,
            "ChallengeIndicator": "01"
        },
      
        "MerchantResponseUrl": "{{MERCHANT_URL}}" //Please use a valid URL. PowerTranz's servers will send 
          //a response to the merchant response url. It's a callback URL.
    }
}
```

```
{
  "PowerTranzId": "99990001",
  "ResponseMessage": "Recurrence successful",
  "ResponseCode": "R0",
  "Cycle": 1,
  "CycleDate": "20240903",
  "AttemptDate": "20240903",
  "Attempt": 1,
  "NextExecutionDate": "20240910",
  "ExpiryDate": "20241023",
  "Active": true,
  "Frequency": "W",
  "InitialTransactionIdentifier": "02d87f82-b01b-4077-90a4-a18ab84a87e8",
  "PaymentResponse": {
    "TransactionType": 2,
    "Approved": true,
    "AuthorizationCode": "123456",
    "TransactionIdentifier": "02d87f82-b01b-4077-90a4-a18ab84a87e8",
    "TotalAmount": 1,
    "CurrencyCode": "840",
    "RRN": "424721415899",
    "CardBrand": "Visa",
    "IsoResponseCode": "00",
    "ResponseMessage": "Transaction is approved",
    "ExternalIdentifier": "My Managed Recurring",
    "OrderIdentifier": "638562297798519003"
  }
}
```

```
{
  "PowerTranzId": "99990001",
  "ResponseMessage": "Recurrence successful",
  "ResponseCode": "R0",
  "Cycle": 1,
  "CycleDate": "20240903",
  "AttemptDate": "20240903",
  "Attempt": 1,
  "NextExecutionDate": "20240910",
  "ExpiryDate": "20241023",
  "Active": true,
  "Frequency": "W",
  "InitialTransactionIdentifier": "02d87f82-b01b-4077-90a4-a18ab84a87e8",
  "PaymentResponse": {
    "TransactionType": 2,
    "Approved": true,
    "AuthorizationCode": "123456",
    "TransactionIdentifier": "02d87f82-b01b-4077-90a4-a18ab84a87e8",
    "TotalAmount": 1,
    "CurrencyCode": "840",
    "RRN": "424721415899",
    "CardBrand": "Visa",
    "IsoResponseCode": "00",
    "ResponseMessage": "Transaction is approved",
    "ExternalIdentifier": "My Managed Recurring",
    "OrderIdentifier": "638562297798519003"
  }
}
```

```
{
  "PowerTranzId": "99990001",
  "ResponseMessage": "Managed recurring setup only",
  "ResponseCode": "R1",
  "Cycle": 0,
  "Attempt": 0,
  "NextExecutionDate": "20240904",
  "ExpiryDate": "20240908",
  "Active": true,
  "Frequency": "D",
  "InitialTransactionIdentifier": "46acdb9c-51ab-40d7-8aec-6d35fd0a4509"
}
```

```
{
  "PowerTranzId": "99990001",
  "ResponseMessage": "Managed recurring setup only",
  "ResponseCode": "R1",
  "Cycle": 0,
  "Attempt": 0,
  "NextExecutionDate": "20240904",
  "ExpiryDate": "20240908",
  "Active": true,
  "Frequency": "D",
  "InitialTransactionIdentifier": "46acdb9c-51ab-40d7-8aec-6d35fd0a4509"
}
```

```
{
    "RecurringIdentifier": "a3bb76f4-8bcc-4155-a207-eb9448e9ffd4",
    }
```

```
{
    "RecurringIdentifier": "a3bb76f4-8bcc-4155-a207-eb9448e9ffd4",
    }
```

```
{
    "RecurringIdentifier": "a3bb76f4-8bcc-4155-a207-eb9448e9ffd4",
    "RequestType": "CancelRecurring",
    "IsoResponseCode": "R5",
    "ResponseMessage": "Recurring canceled",
    "RequestIdentifier": "a1600b83-c0e7-43d9-925c-18c082860ed4"
}
```

```
{
    "RecurringIdentifier": "a3bb76f4-8bcc-4155-a207-eb9448e9ffd4",
    "RequestType": "CancelRecurring",
    "IsoResponseCode": "R5",
    "ResponseMessage": "Recurring canceled",
    "RequestIdentifier": "a1600b83-c0e7-43d9-925c-18c082860ed4"
}
```

```
{
"PowerTranzId": "99990001",
"ResponseMessage": "Recurring canceled",
"ResponseCode": "R5",
"Cycle": 1,
"CycleDate": "20240831",
"AttemptDate": "20240831",
"Attempt": 1,
"ExpiryDate": "20250831",
"Active": false,
"Frequency": "W",
"InitialTransactionIdentifier": "a3bb76f4-8bcc-4155-a207-eb9448e9ffd4"
}
```

```
{
"PowerTranzId": "99990001",
"ResponseMessage": "Recurring canceled",
"ResponseCode": "R5",
"Cycle": 1,
"CycleDate": "20240831",
"AttemptDate": "20240831",
"Attempt": 1,
"ExpiryDate": "20250831",
"Active": false,
"Frequency": "W",
"InitialTransactionIdentifier": "a3bb76f4-8bcc-4155-a207-eb9448e9ffd4"
}
```


---

## Analyze API response

**URL:** https://developer.powertranz.com/docs/putting-all-together  
**Path:** `/docs/putting-all-together`

In this section, we aim to create a general guideline about how to determine if a 3DS authentication was successful and if you can proceed with payment completion. If you do not use FraudCheck service, this determination is reliant on three key factors: the "3DS Authentication Status," the "ECI value," and the "IsoResponseCode."
Essentially, this process can be broken down into two steps. First, you check the outcome of the 3DS authentication and subsequently, based on your risk tolerance, you make a decision about proceeding with the payment completion.
If you are utilizing the FraudCheck service it is important to examine and interpret the "ResponseCode," "FcResponseCode," "FcScore," and "FcDetails" elements. Based on your organization's risk appetite, these factors will aid in determining whether you are comfortable proceeding with the payment completion.
The final decision can be made by combing risk levels from 3DS and Fraudcheck responses, if you use both of them.
What to Do After an Unsuccessful/high risk Authentication ?
Below are some options that you could consider. The best solution will depend on your business and the type of goods and services sold.
1- Ask the customer to pay using a different payment method.
2- If the authentication service is unavailable or an error occurred during authentication or you have evaluated the transaction risk as High, you may consider requesting that the customer repeats the transaction. If the cardholder failed authentication, you are strongly advised not to proceed, particularly for high-value goods or services
🚧
Note !
If you want to performs additional security checks (without using 3DS2) to verify the customer's identity be aware that you will not benefit from liability shift and may be held liable for fraudulent transactions.


---

## Recurring Notification Response Codes

**URL:** https://developer.powertranz.com/docs/recurring-notification-response-codes  
**Path:** `/docs/recurring-notification-response-codes`

When the Powertranz managed recurrences run on the defined schedule, a notification will be sent to the webhook URL provided during setup. you should analyze the response codes and decide about next steps.
Here is a table with possible response codes with details about them.
ResponseCode
Description
Note
R0
Recurrence successful.
Initial
or
subsequent
recurrence is successful and
PaymentResponse.IsoResponseCode=00
shows the financial transaction is approved.
R1
Managed recurring setup successful.
Your recurring transaction setup is successful. You will receive this response code when you set up recurring transaction using Auth or /SPI/Auth endpoint with a StartDate in the future. Please note, Payment Response will not be provided. Your Authorization transaction was approved but was not captured.
R4
Recurrence successful for last execution. Recurrence is expiring.
This is your last recurrence and
PaymentResponse.IsoResponseCode
shows your financial transaction results. Your recurring transaction last cycle has been completed.
RD0
Recurrence was not approved.
Subsequent
recurrence was processed but financial transaction was not approved. please check
PaymentResponse.IsoResponseCode
to find out more about the reason for decline.
RD1
Recurrence was not approved. Further recurrences are expired.
This is your last recurrence. all
attempts
on your last recurrent transaction were declined. please check
PaymentResponse.IsoResponseCode
to find out more about the reason for decline.
RD2
Recurrence was not approved. Further attempts not allowed and recurring cycle is cancelled.
This is your last recurrence. all
attempts
on your recurring transaction were declined.please check
PaymentResponse.IsoResponseCode
to find out more about the reason for decline. your recurrency is Canceled.
RD3
Recurrence was not approved. Further attempts not allowed and recurring cycle is skipped.
All
attempts
on
this
recurring transaction were declined. Please check
PaymentResponse.IsoResponseCode
to find out more about the reason for decline. your recurrency is active and will be processed on next cycle.
RE
Recurring error. Initial recurring failed as first notification was not successful.
Your financial transaction will be reversed and recurring setup is not successful  .This error code will be sent in
API response
to your first call ( to setup recurring) if your webhook endpoint times out.  To acknowledge notifications a HTTP 200 is  expected from your webhook endpoint. Additional details in Errors object
RE
Recurring error
Your recurring transaction is not successful . Please contact Powertranz support team. Additional details in Errors object.
R5
Recurring canceled
Recurring cancellation was successful.
Samples
Please have a look to a few samples that might give you a better idea about recurring notifications with different response codes.
Recurrence successful
JSON
{
"PowerTranzId": "99990001",
"ResponseMessage": "Recurrence successful",
"ResponseCode": "R0",
"Cycle": 1,
"CycleDate": "20240903",
"AttemptDate": "20240903",
"Attempt": 1,
"NextExecutionDate": "20240910",
"ExpiryDate": "20241023",
"Active": true,
"Frequency": "W",
"InitialTransactionIdentifier": "02d87f82-b01b-4077-90a4-a18ab84a87e8",
"PaymentResponse": {
"TransactionType": 2,
"Approved": true,
"AuthorizationCode": "123456",
"TransactionIdentifier": "02d87f82-b01b-4077-90a4-a18ab84a87e8",
"TotalAmount": 1,
"CurrencyCode": "840",
"RRN": "424721415899",
"CardBrand": "Visa",
"IsoResponseCode": "00",
"ResponseMessage": "Transaction is approved",
"ExternalIdentifier": "My Managed Recurring",
"OrderIdentifier": "638562297798519003"
}
}
Managed recurring setup successful
JSON
{
"PowerTranzId": "99990001",
"ResponseMessage": "Managed recurring setup only",
"ResponseCode": "R1",
"Cycle": 0,
"Attempt": 0,
"NextExecutionDate": "20240904",
"ExpiryDate": "20240908",
"Active": true,
"Frequency": "D",
"InitialTransactionIdentifier": "46acdb9c-51ab-40d7-8aec-6d35fd0a4509"
}
Recurrence successful for last execution. Recurrence is expiring
JSON
{
"PowerTranzId": "99990001",
"ResponseMessage": "Successful. Last execution: recurrence is expiring.",
"ResponseCode": "R4",
"Cycle": 3,
"CycleDate": "20240917",
"AttemptDate": "20240917",
"Attempt": 1,
"ExpiryDate": "20240917",
"Active": false,
"Frequency": "W",
"InitialTransactionIdentifier": "25e9c9c1-af32-4750-8983-3f139aad9d24",
"PaymentResponse": {
"TransactionType": 2,
"Approved": true,
"AuthorizationCode": "123456",
"TransactionIdentifier": "77f51319-6ea5-485b-a3b2-5a57db62af5e",
"TotalAmount": 1,
"CurrencyCode": "840",
"RRN": "424723734679",
"CardBrand": "Visa",
"IsoResponseCode": "00",
"ResponseMessage": "Transaction is approved",
"ExternalIdentifier": "My Managed Recurring",
"OrderIdentifier": "638562307518852834-4"
}
}
Recurrence was not approved
JSON
{
"PowerTranzId": "99990001",
"ResponseMessage": "Recurrence not approved",
"ResponseCode": "RD0",
"Cycle": 4,
"CycleDate": "20240924",
"AttemptDate": "20240924",
"Attempt": 1,
"NextExecutionDate": "20241001",
"ExpiryDate": "20241023",
"Active": true,
"Frequency": "W",
"InitialTransactionIdentifier": "02d87f82-b01b-4077-90a4-a18ab84a87e8",
"PaymentResponse": {
"TransactionType": 2,
"Approved": false,
"TransactionIdentifier": "5d926ce0-74ce-4e12-a963-ddae55359b90",
"TotalAmount": 1,
"CurrencyCode": "840",
"RRN": "424721415910",
"CardBrand": "Visa",
"IsoResponseCode": "05",
"ResponseMessage": "Transaction is declined",
"ExternalIdentifier": "My Managed Recurring",
"OrderIdentifier": "638562297798519003-3"
}
}
Recurrence was not approved and further recurrences are expired
JSON
{
"PowerTranzId": "99990001",
"ResponseMessage": "Not approved. Further recurrences are expired.",
"ResponseCode": "RD1",
"Cycle": 3,
"CycleDate": "20240917",
"AttemptDate": "20240917",
"Attempt": 1,
"ExpiryDate": "20240917",
"Active": false,
"Frequency": "W",
"InitialTransactionIdentifier": "86ad1fe1-5b57-496b-bde3-4390f1698e96",
"PaymentResponse": {
"TransactionType": 2,
"Approved": false,
"TransactionIdentifier": "d32aea53-0cff-4e26-b5a4-812cc0bbc30a",
"TotalAmount": 1,
"CurrencyCode": "840",
"RRN": "424723415950",
"CardBrand": "Visa",
"IsoResponseCode": "98",
"ResponseMessage": "Transaction is declined",
"ExternalIdentifier": "My Managed Recurring",
"OrderIdentifier": "638562297798519003-3"
}
}
Recurrence was not approved, further attempts not allowed and recurring cycle is cancelled
JSON
{
"PowerTranzId": "99990001",
"ResponseMessage": "Not approved. Further attempts disallowed. Recurring is canceled.",
"ResponseCode": "RD2",
"Cycle": 8,
"CycleDate": "20241022",
"AttemptDate": "20241023",
"Attempt": 2,
"ExpiryDate": "20241023",
"Active": false,
"Frequency": "W",
"InitialTransactionIdentifier": "02d87f82-b01b-4077-90a4-a18ab84a87e8",
"PaymentResponse": {
"TransactionType": 2,
"Approved": false,
"TransactionIdentifier": "54c91a89-56f2-471f-9789-b6ec3373266d",
"TotalAmount": 1,
"CurrencyCode": "840",
"RRN": "424722415938",
"CardBrand": "Visa",
"IsoResponseCode": "98",
"ResponseMessage": "Transaction is declined",
"ExternalIdentifier": "My Managed Recurring",
"OrderIdentifier": "638561468490838711-2"
}
}
Recurrence was not approved, further attempts not allowed and recurring cycle is skipped
JSON
{
"PowerTranzId": "99990001",
"ResponseMessage": "Not approved. Further attempts disallowed. Cycle skipped.",
"ResponseCode": "RD3",
"Cycle": 4,
"CycleDate": "20240924",
"AttemptDate": "20240925",
"Attempt": 2,
"NextExecutionDate": "20241001",
"ExpiryDate": "20241023",
"Active": true,
"Frequency": "W",
"InitialTransactionIdentifier": "02d87f82-b01b-4077-90a4-a18ab84a87e8",
"PaymentResponse": {
"TransactionType": 2,
"Approved": false,
"TransactionIdentifier": "002cd64d-41d4-4735-8011-f80150eb880e",
"TotalAmount": 1,
"CurrencyCode": "840",
"RRN": "424722415912",
"CardBrand": "Visa",
"IsoResponseCode": "98",
"ResponseMessage": "Transaction is declined",
"ExternalIdentifier": "My Managed Recurring",
"OrderIdentifier": "638562348632551814-1"
}
}
Recurring error. Initial recurring failed as first notification was not successful
JSON
{
"TransactionType": 1,
"Approved": false,
"AuthorizationCode": "123456",
"TransactionIdentifier": "ee552299-24ce-495e-a5c9-05ca2d065cad",
"TotalAmount": 1.00,
"CurrencyCode": "840",
"RRN": "419222584906",
"CardBrand": "Visa",
"IsoResponseCode": "RE",
"ResponseMessage": "Recurring error",
"ExternalIdentifier": "My Managed RecurringInitial",
"OrderIdentifier": "638562354362791182",
"Errors": [
{
"Code": "1348",
"Message": "Notification failed: 0"
}
]
}
Recurring cancellation successful.
JSON
{
"PowerTranzId": "88804186",
"ResponseMessage": "Recurring canceled",
"ResponseCode": "R5",
"Cycle": 1,
"CycleDate": "20240831",
"AttemptDate": "20240831",
"Attempt": 1,
"ExpiryDate": "20250831",
"Active": false,
"Frequency": "W",
"InitialTransactionIdentifier": "6aaa96c2-de25-4c74-976b-f6d5ff281fe8"
}

### Code Examples

```
{
  "PowerTranzId": "99990001",
  "ResponseMessage": "Recurrence successful",
  "ResponseCode": "R0",
  "Cycle": 1,
  "CycleDate": "20240903",
  "AttemptDate": "20240903",
  "Attempt": 1,
  "NextExecutionDate": "20240910",
  "ExpiryDate": "20241023",
  "Active": true,
  "Frequency": "W",
  "InitialTransactionIdentifier": "02d87f82-b01b-4077-90a4-a18ab84a87e8",
  "PaymentResponse": {
    "TransactionType": 2,
    "Approved": true,
    "AuthorizationCode": "123456",
    "TransactionIdentifier": "02d87f82-b01b-4077-90a4-a18ab84a87e8",
    "TotalAmount": 1,
    "CurrencyCode": "840",
    "RRN": "424721415899",
    "CardBrand": "Visa",
    "IsoResponseCode": "00",
    "ResponseMessage": "Transaction is approved",
    "ExternalIdentifier": "My Managed Recurring",
    "OrderIdentifier": "638562297798519003"
  }
}
```

```
{
  "PowerTranzId": "99990001",
  "ResponseMessage": "Recurrence successful",
  "ResponseCode": "R0",
  "Cycle": 1,
  "CycleDate": "20240903",
  "AttemptDate": "20240903",
  "Attempt": 1,
  "NextExecutionDate": "20240910",
  "ExpiryDate": "20241023",
  "Active": true,
  "Frequency": "W",
  "InitialTransactionIdentifier": "02d87f82-b01b-4077-90a4-a18ab84a87e8",
  "PaymentResponse": {
    "TransactionType": 2,
    "Approved": true,
    "AuthorizationCode": "123456",
    "TransactionIdentifier": "02d87f82-b01b-4077-90a4-a18ab84a87e8",
    "TotalAmount": 1,
    "CurrencyCode": "840",
    "RRN": "424721415899",
    "CardBrand": "Visa",
    "IsoResponseCode": "00",
    "ResponseMessage": "Transaction is approved",
    "ExternalIdentifier": "My Managed Recurring",
    "OrderIdentifier": "638562297798519003"
  }
}
```

```
{
  "PowerTranzId": "99990001",
  "ResponseMessage": "Managed recurring setup only",
  "ResponseCode": "R1",
  "Cycle": 0,
  "Attempt": 0,
  "NextExecutionDate": "20240904",
  "ExpiryDate": "20240908",
  "Active": true,
  "Frequency": "D",
  "InitialTransactionIdentifier": "46acdb9c-51ab-40d7-8aec-6d35fd0a4509"
}
```

```
{
  "PowerTranzId": "99990001",
  "ResponseMessage": "Managed recurring setup only",
  "ResponseCode": "R1",
  "Cycle": 0,
  "Attempt": 0,
  "NextExecutionDate": "20240904",
  "ExpiryDate": "20240908",
  "Active": true,
  "Frequency": "D",
  "InitialTransactionIdentifier": "46acdb9c-51ab-40d7-8aec-6d35fd0a4509"
}
```

```
{
  "PowerTranzId": "99990001",
   "ResponseMessage": "Successful. Last execution: recurrence is expiring.",
  "ResponseCode": "R4",
  "Cycle": 3,
  "CycleDate": "20240917",
  "AttemptDate": "20240917",
  "Attempt": 1,
  "ExpiryDate": "20240917",
  "Active": false,
  "Frequency": "W",
  "InitialTransactionIdentifier": "25e9c9c1-af32-4750-8983-3f139aad9d24",
  "PaymentResponse": {
    "TransactionType": 2,
    "Approved": true,
    "AuthorizationCode": "123456",
    "TransactionIdentifier": "77f51319-6ea5-485b-a3b2-5a57db62af5e",
    "TotalAmount": 1,
    "CurrencyCode": "840",
    "RRN": "424723734679",
    "CardBrand": "Visa",
    "IsoResponseCode": "00",
    "ResponseMessage": "Transaction is approved",
    "ExternalIdentifier": "My Managed Recurring",
    "OrderIdentifier": "638562307518852834-4"
  }
}
```

```
{
  "PowerTranzId": "99990001",
   "ResponseMessage": "Successful. Last execution: recurrence is expiring.",
  "ResponseCode": "R4",
  "Cycle": 3,
  "CycleDate": "20240917",
  "AttemptDate": "20240917",
  "Attempt": 1,
  "ExpiryDate": "20240917",
  "Active": false,
  "Frequency": "W",
  "InitialTransactionIdentifier": "25e9c9c1-af32-4750-8983-3f139aad9d24",
  "PaymentResponse": {
    "TransactionType": 2,
    "Approved": true,
    "AuthorizationCode": "123456",
    "TransactionIdentifier": "77f51319-6ea5-485b-a3b2-5a57db62af5e",
    "TotalAmount": 1,
    "CurrencyCode": "840",
    "RRN": "424723734679",
    "CardBrand": "Visa",
    "IsoResponseCode": "00",
    "ResponseMessage": "Transaction is approved",
    "ExternalIdentifier": "My Managed Recurring",
    "OrderIdentifier": "638562307518852834-4"
  }
}
```

```
{
  "PowerTranzId": "99990001",
   "ResponseMessage": "Recurrence not approved",
  "ResponseCode": "RD0",
  "Cycle": 4,
  "CycleDate": "20240924",
  "AttemptDate": "20240924",
  "Attempt": 1,
  "NextExecutionDate": "20241001",
  "ExpiryDate": "20241023",
  "Active": true,
  "Frequency": "W",
  "InitialTransactionIdentifier": "02d87f82-b01b-4077-90a4-a18ab84a87e8",
  "PaymentResponse": {
    "TransactionType": 2,
    "Approved": false,
    "TransactionIdentifier": "5d926ce0-74ce-4e12-a963-ddae55359b90",
    "TotalAmount": 1,
    "CurrencyCode": "840",
    "RRN": "424721415910",
    "CardBrand": "Visa",
    "IsoResponseCode": "05",
    "ResponseMessage": "Transaction is declined",
    "ExternalIdentifier": "My Managed Recurring",
    "OrderIdentifier": "638562297798519003-3"
  }
}
```

```
{
  "PowerTranzId": "99990001",
   "ResponseMessage": "Recurrence not approved",
  "ResponseCode": "RD0",
  "Cycle": 4,
  "CycleDate": "20240924",
  "AttemptDate": "20240924",
  "Attempt": 1,
  "NextExecutionDate": "20241001",
  "ExpiryDate": "20241023",
  "Active": true,
  "Frequency": "W",
  "InitialTransactionIdentifier": "02d87f82-b01b-4077-90a4-a18ab84a87e8",
  "PaymentResponse": {
    "TransactionType": 2,
    "Approved": false,
    "TransactionIdentifier": "5d926ce0-74ce-4e12-a963-ddae55359b90",
    "TotalAmount": 1,
    "CurrencyCode": "840",
    "RRN": "424721415910",
    "CardBrand": "Visa",
    "IsoResponseCode": "05",
    "ResponseMessage": "Transaction is declined",
    "ExternalIdentifier": "My Managed Recurring",
    "OrderIdentifier": "638562297798519003-3"
  }
}
```

```
{
  "PowerTranzId": "99990001",
  "ResponseMessage": "Not approved. Further recurrences are expired.",
  "ResponseCode": "RD1",
  "Cycle": 3,
  "CycleDate": "20240917",
  "AttemptDate": "20240917",
  "Attempt": 1,
  "ExpiryDate": "20240917",
  "Active": false,
  "Frequency": "W",
  "InitialTransactionIdentifier": "86ad1fe1-5b57-496b-bde3-4390f1698e96",
  "PaymentResponse": {
    "TransactionType": 2,
    "Approved": false,
    "TransactionIdentifier": "d32aea53-0cff-4e26-b5a4-812cc0bbc30a",
    "TotalAmount": 1,
    "CurrencyCode": "840",
    "RRN": "424723415950",
    "CardBrand": "Visa",
    "IsoResponseCode": "98",
    "ResponseMessage": "Transaction is declined",
    "ExternalIdentifier": "My Managed Recurring",
    "OrderIdentifier": "638562297798519003-3"
  }
}
```

```
{
  "PowerTranzId": "99990001",
  "ResponseMessage": "Not approved. Further recurrences are expired.",
  "ResponseCode": "RD1",
  "Cycle": 3,
  "CycleDate": "20240917",
  "AttemptDate": "20240917",
  "Attempt": 1,
  "ExpiryDate": "20240917",
  "Active": false,
  "Frequency": "W",
  "InitialTransactionIdentifier": "86ad1fe1-5b57-496b-bde3-4390f1698e96",
  "PaymentResponse": {
    "TransactionType": 2,
    "Approved": false,
    "TransactionIdentifier": "d32aea53-0cff-4e26-b5a4-812cc0bbc30a",
    "TotalAmount": 1,
    "CurrencyCode": "840",
    "RRN": "424723415950",
    "CardBrand": "Visa",
    "IsoResponseCode": "98",
    "ResponseMessage": "Transaction is declined",
    "ExternalIdentifier": "My Managed Recurring",
    "OrderIdentifier": "638562297798519003-3"
  }
}
```

```
{
  "PowerTranzId": "99990001",
   "ResponseMessage": "Not approved. Further attempts disallowed. Recurring is canceled.",
  "ResponseCode": "RD2",
  "Cycle": 8,
  "CycleDate": "20241022",
  "AttemptDate": "20241023",
  "Attempt": 2,
  "ExpiryDate": "20241023",
  "Active": false,
  "Frequency": "W",
  "InitialTransactionIdentifier": "02d87f82-b01b-4077-90a4-a18ab84a87e8",
  "PaymentResponse": {
    "TransactionType": 2,
    "Approved": false,
    "TransactionIdentifier": "54c91a89-56f2-471f-9789-b6ec3373266d",
    "TotalAmount": 1,
    "CurrencyCode": "840",
    "RRN": "424722415938",
    "CardBrand": "Visa",
    "IsoResponseCode": "98",
    "ResponseMessage": "Transaction is declined",
    "ExternalIdentifier": "My Managed Recurring",
    "OrderIdentifier": "638561468490838711-2"
  }
}
```

```
{
  "PowerTranzId": "99990001",
   "ResponseMessage": "Not approved. Further attempts disallowed. Recurring is canceled.",
  "ResponseCode": "RD2",
  "Cycle": 8,
  "CycleDate": "20241022",
  "AttemptDate": "20241023",
  "Attempt": 2,
  "ExpiryDate": "20241023",
  "Active": false,
  "Frequency": "W",
  "InitialTransactionIdentifier": "02d87f82-b01b-4077-90a4-a18ab84a87e8",
  "PaymentResponse": {
    "TransactionType": 2,
    "Approved": false,
    "TransactionIdentifier": "54c91a89-56f2-471f-9789-b6ec3373266d",
    "TotalAmount": 1,
    "CurrencyCode": "840",
    "RRN": "424722415938",
    "CardBrand": "Visa",
    "IsoResponseCode": "98",
    "ResponseMessage": "Transaction is declined",
    "ExternalIdentifier": "My Managed Recurring",
    "OrderIdentifier": "638561468490838711-2"
  }
}
```

```
{
  "PowerTranzId": "99990001",
   "ResponseMessage": "Not approved. Further attempts disallowed. Cycle skipped.",
  "ResponseCode": "RD3",
  "Cycle": 4,
  "CycleDate": "20240924",
  "AttemptDate": "20240925",
  "Attempt": 2,
  "NextExecutionDate": "20241001",
  "ExpiryDate": "20241023",
  "Active": true,
  "Frequency": "W",
  "InitialTransactionIdentifier": "02d87f82-b01b-4077-90a4-a18ab84a87e8",
  "PaymentResponse": {
    "TransactionType": 2,
    "Approved": false,
    "TransactionIdentifier": "002cd64d-41d4-4735-8011-f80150eb880e",
    "TotalAmount": 1,
    "CurrencyCode": "840",
    "RRN": "424722415912",
    "CardBrand": "Visa",
    "IsoResponseCode": "98",
    "ResponseMessage": "Transaction is declined",
    "ExternalIdentifier": "My Managed Recurring",
    "OrderIdentifier": "638562348632551814-1"
  }
}
```

```
{
  "PowerTranzId": "99990001",
   "ResponseMessage": "Not approved. Further attempts disallowed. Cycle skipped.",
  "ResponseCode": "RD3",
  "Cycle": 4,
  "CycleDate": "20240924",
  "AttemptDate": "20240925",
  "Attempt": 2,
  "NextExecutionDate": "20241001",
  "ExpiryDate": "20241023",
  "Active": true,
  "Frequency": "W",
  "InitialTransactionIdentifier": "02d87f82-b01b-4077-90a4-a18ab84a87e8",
  "PaymentResponse": {
    "TransactionType": 2,
    "Approved": false,
    "TransactionIdentifier": "002cd64d-41d4-4735-8011-f80150eb880e",
    "TotalAmount": 1,
    "CurrencyCode": "840",
    "RRN": "424722415912",
    "CardBrand": "Visa",
    "IsoResponseCode": "98",
    "ResponseMessage": "Transaction is declined",
    "ExternalIdentifier": "My Managed Recurring",
    "OrderIdentifier": "638562348632551814-1"
  }
}
```

```
{
  "TransactionType": 1,
  "Approved": false,
  "AuthorizationCode": "123456",
  "TransactionIdentifier": "ee552299-24ce-495e-a5c9-05ca2d065cad",
  "TotalAmount": 1.00,
  "CurrencyCode": "840",
  "RRN": "419222584906",
  "CardBrand": "Visa",
  "IsoResponseCode": "RE",
  "ResponseMessage": "Recurring error",
  "ExternalIdentifier": "My Managed RecurringInitial",
  "OrderIdentifier": "638562354362791182",
  "Errors": [
    {
      "Code": "1348",
      "Message": "Notification failed: 0"
    }
  ]
}
```

```
{
  "TransactionType": 1,
  "Approved": false,
  "AuthorizationCode": "123456",
  "TransactionIdentifier": "ee552299-24ce-495e-a5c9-05ca2d065cad",
  "TotalAmount": 1.00,
  "CurrencyCode": "840",
  "RRN": "419222584906",
  "CardBrand": "Visa",
  "IsoResponseCode": "RE",
  "ResponseMessage": "Recurring error",
  "ExternalIdentifier": "My Managed RecurringInitial",
  "OrderIdentifier": "638562354362791182",
  "Errors": [
    {
      "Code": "1348",
      "Message": "Notification failed: 0"
    }
  ]
}
```

```
{
"PowerTranzId": "88804186",
"ResponseMessage": "Recurring canceled",
"ResponseCode": "R5",
"Cycle": 1,
"CycleDate": "20240831",
"AttemptDate": "20240831",
"Attempt": 1,
"ExpiryDate": "20250831",
"Active": false,
"Frequency": "W",
"InitialTransactionIdentifier": "6aaa96c2-de25-4c74-976b-f6d5ff281fe8"
}
```

```
{
"PowerTranzId": "88804186",
"ResponseMessage": "Recurring canceled",
"ResponseCode": "R5",
"Cycle": 1,
"CycleDate": "20240831",
"AttemptDate": "20240831",
"Attempt": 1,
"ExpiryDate": "20250831",
"Active": false,
"Frequency": "W",
"InitialTransactionIdentifier": "6aaa96c2-de25-4c74-976b-f6d5ff281fe8"
}
```

### Tables

| ResponseCode | Description | Note |
| --- | --- | --- |
| R0 | Recurrence successful. | Initialorsubsequentrecurrence is successful andPaymentResponse.IsoResponseCode=00shows the financial transaction is approved. |
| R1 | Managed recurring setup successful. | Your recurring transaction setup is successful. You will receive this response code when you set up recurring transaction using Auth or /SPI/Auth endpoint with a StartDate in the future. Please note, Payment Response will not be provided. Your Authorization transaction was approved but was not captured. |
| R4 | Recurrence successful for last execution. Recurrence is expiring. | This is your last recurrence andPaymentResponse.IsoResponseCodeshows your financial transaction results. Your recurring transaction last cycle has been completed. |
| RD0 | Recurrence was not approved. | Subsequentrecurrence was processed but financial transaction was not approved. please checkPaymentResponse.IsoResponseCodeto find out more about the reason for decline. |
| RD1 | Recurrence was not approved. Further recurrences are expired. | This is your last recurrence. allattemptson your last recurrent transaction were declined. please checkPaymentResponse.IsoResponseCodeto find out more about the reason for decline. |
| RD2 | Recurrence was not approved. Further attempts not allowed and recurring cycle is cancelled. | This is your last recurrence. allattemptson your recurring transaction were declined.please checkPaymentResponse.IsoResponseCodeto find out more about the reason for decline. your recurrency is Canceled. |
| RD3 | Recurrence was not approved. Further attempts not allowed and recurring cycle is skipped. | Allattemptsonthisrecurring transaction were declined. Please checkPaymentResponse.IsoResponseCodeto find out more about the reason for decline. your recurrency is active and will be processed on next cycle. |
| RE | Recurring error. Initial recurring failed as first notification was not successful. | Your financial transaction will be reversed and recurring setup is not successful  .This error code will be sent inAPI responseto your first call ( to setup recurring) if your webhook endpoint times out.  To acknowledge notifications a HTTP 200 is  expected from your webhook endpoint. Additional details in Errors object |
| RE | Recurring error | Your recurring transaction is not successful . Please contact Powertranz support team. Additional details in Errors object. |
| R5 | Recurring canceled | Recurring cancellation was successful. |


---

## Recurring Transactions

**URL:** https://developer.powertranz.com/docs/recurring-transactions  
**Path:** `/docs/recurring-transactions`

Recurring payments typically refer to transactions that occur on a regular pre-arranged schedule and is agreed upon between the cardholder and the merchant. Powertranz offers two different methods for merchants to submit transactions for recurring payments.
Powertranz Managed Recurring
Powertranz managed recurring is where the merchant sends a managed recurring request with details for the initial transactions as well as the desired recurring schedule. Once the request is received, validated and approved Powertranz will store and execute the transactions on the agreed schedule.
Merchant Managed Recurring
Merchant managed recurring is where the merchant fully manages the recurring schedule and sends Powertranz the transactions each time a scheduled recurrence is set to occur. Transactions are flagged in the incoming message requests for the initial recurrence and for each subsequent payment.


---

## ResponseCode

**URL:** https://developer.powertranz.com/docs/responsecode  
**Path:** `/docs/responsecode`

ResponseCode
in the FraudCheck object will showcase the result of the Kount FraudCheck request.
A completed Kount request will carry a response of
FC0
. A timeout or error during the Kount process will be reflected in the ResponseCode and the Errors object array.


---

## Risk Assesment

**URL:** https://developer.powertranz.com/docs/risk-assesment  
**Path:** `/docs/risk-assesment`

Kount's risk assessment approaches, specifically the Persona Score and Omniscore, are used to evaluate the risk associated with a transaction or user and help businesses make informed decisions about whether to accept, reject, or review a transaction.
Persona Score:
A Persona is created from a combination of data elements received for a transaction or group of transactions.
Each transaction is examined against Kount's entire customer base of transactional data in search of linked
data elements, allowing for the creation of a Persona as a unique, identifiable entity. A given Persona has a 14-day duration. During this interval, the transaction will be continuously reevaluated to identify additional risk.
Persona Score - 1 to 99
A higher Persona Score indicates a
higher
likelihood of fraud
Omni Score
Omni Score is a transaction safety rating that can be used in rule creation and during the manual review
process to determine the disposition of an order (approve, decline, review).
It is the output of Kount's next generation AI model analyzing hundreds of millions of transactions—their outcomes (including approvals, declines, chargebacks, refunds, etc.) and their real-time linkages and patterns. The AI weighs the risk of fraud against the value of the customer and provides an evaluation (approximating an experienced human fraud
analyst) in the form of a score which helps identify good customers, bad customers, and fraudsters. The higher the score the lower the risk.
Omniscore - 1 to 99
A higher Persona Score indicates a
lower
likelihood of fraud
📘
Note !
Please refer to URLs below to get more information about Persona and Omni score.
https://support.kount.com/hc/en-us/articles/360045237952-Persona-Technology-and-Persona-Score-Usage
)
https://support.kount.com/hc/en-us/articles/360045236712-Omniscore-Overview


---

## Rules and Rulesets

**URL:** https://developer.powertranz.com/docs/rules-and-rulesets  
**Path:** `/docs/rules-and-rulesets`

Kount Rules
Kount Rules are predefined conditions or criteria that are used to evaluate and analyze various aspects of an online transaction or activity. These rules are created based on specific patterns, behaviors, or characteristics associated with fraudulent or suspicious actions. Each rule is designed to trigger an alert or action if certain conditions are met during the processing of a transaction. For example, a rule might be set to flag transactions originating from a specific geographic location that has a high fraud rate or transactions with unusual purchase quantities within a short time frame.
Kount Rulesets
Kount Rulesets are collections or groups of Kount rules that are grouped together based on a particular theme or purpose. Instead of managing individual rules separately, rulesets provide a more organized and efficient way to handle a larger set of rules. Each ruleset can contain multiple rules that collectively contribute to the risk assessment process. Rulesets help businesses tailor their risk management strategies to different scenarios or types of transactions.
To configure rules and rulesets, after logging in to Kount dashboard, navigate to
Fraud Control
.
Kount Portal - "Fraud Control" Menu
📘
Note !
Kount provides a default set of rules based upon the merchant’s business. It is expected that these will be examined and adapted to align with the specific business needs of the merchant.
Modifying or Adjusting existing Kount Rules
To enable, disable or change action of a Rule, navigate to Rules section under Fraud Control, select the Kount Rule and modify it using drop down menu under the rules table.
Kount Portal - Modify Rules
To adjust the rule to fit into your requirements, click on the
Condition
column on the desired Rule.
Make the adjustment desired then Save the adjusted Rule using the button in the lower right corner of the screen.
Kount Portal - Conditions
Add New Kount Rule
You can add Kount Rules by clicking add rule button on lower right corner of Rules table.
Select the desired Rule Condition(s) from the left hand menu list and the action to take in the upper right pull down menu.   This sets the Response Action to be returned when the rule is triggered.
Kount Portal - Add Rule
Select the appropriate checkbox on the left if you wish the rule to be disabled or marked as important.   Add a label for the Rule in the Rule Descriptor and select the ‘Create Rule’ button to save the rule.
❗️
Important
Once a new rule is added or updated the Rule Set must be saved. The Rule Set must then be activated after it is saved.
👍
Online Resource
For more information on Kount rules and the Kount portal, please reach out to the Powertranz Support team.


---

## Setup

**URL:** https://developer.powertranz.com/docs/setup  
**Path:** `/docs/setup`

Setting up Kount involves several steps .
Contact the Powertranz Business Development team:
Begin by reaching out to business development team. Discuss your business needs, goals, number of transactions and other details. They can guide you through the setup process and provide you with the necessary documentation and resources. They will setup a merchant/Kount ID for you on Kount platform.
📘
Note !
The Business Development team will request you to provide an email address that can be
configured to access the Kount portal for your account. Once the user is created an automated email will
be sent to you with the temporary password for first time login.
SPI Integration
Determine the most suitable SPI integration flow for your business. Include the
FraudCheck
flag set to true which will invoke device data collection in your request. The more detailed elements you include in your request the more effective the Kount validation will be. It is recommended to include Billing Address fields including phone number, email and the cardholders physical address.
Access the Kount Platform:
You can access to the Kount Dashboard using a user name/password that was setup by business development team for you. This is where you'll manage your settings, configure rules, and monitor transaction data.
📘
Note !
To access Kount platform use below URLs :
Staging Platform
:
https://portal.test.Kount.net
Production Platform
:
https://portal.Kount.net
Configure Fraud Rules:
Access the Kount Dashboard and set up fraud detection rules based on your business's risk tolerance and requirements. These rules will determine how transactions are evaluated for potential fraud.
❗️
Important
The Kount portal will include a small set of default rules. It is up to the merchant to have an appointed person or team that is responsible for creating, enabling, editing and managing the rules based on your business model and requirements.
Test Transactions:
Perform thorough testing using Test Card on staging environment. Ensure that the integration is working as expected and that fraud checks are producing accurate results.
Monitor and Adjust:
Once your integration is working as expected, deploy it to production, regularly monitor transactions, fraud alerts, and the overall performance of Kount's solution. Analyze results and adjust fraud rules as needed to optimize accuracy and minimize false positives.


---

## SPI-3DS

**URL:** https://developer.powertranz.com/docs/spi-3ds-1  
**Path:** `/docs/spi-3ds-1`

Introduction
This document is intended as a resource for developers seeking to integrate Powertranz payment processing functionalities into a merchant's website infrastructure. Tailored to technical audiences, this integration guide delves into the intricacies of a simplified 3DS integration method optimized for executing 3DS e-commerce transactions.
E-Commerce with 3D-Secure
The Powertranz gateway supports EMV 3D-Secure versions 2.x for cardholder authentication and sends financial requests (authorization, sale, refund, or void) to the payment networks for cardholder authorization.
A 3D-Secure Request is initiated using the Auth, Sale, or RiskMgmt API methods with the 3D-Secure flag enabled. PowerTranz will query the supported version of 3D-Secure based on the provided card number and the issuing bank's capabilities. The simplified 3DS integration method will handle the required interactions for a 3DS 2.0 authentication which may follow a Frictionless flow (with/without device fingerprinting) or Challenge Flow (with/without device fingerprinting). If 3DS 2.0 is not supported by the card, the transaction can be processed without authentication.
To complete a 3D secure authenticated financial request, there will be an authentication request followed by a payment completion depending on the authentication result. The 3D-Secure authentication request is processed transparently by the Powertranz server and will notify the merchant with the result. The merchant will then decide whether or not to proceed with the financial request.
📘
Note !
For
3DS it is required
that the following fields be sent for all 3DS authentication requests:
“CardholderName”
and
“EmailAddress”
and/or
“PhoneNumber”
(one of the two as a minimum)
Available endpoints
Endpoint
Description
Type
Method
URL
Alive
Gateway status
Non-financial
GET
<API Root>/api/alive
Auth
Performs an authorization securing funds for later capture.
Financial
POST
<API Root>/api/spi/auth
Sale
Performs an authorization with capture.
Financial
POST
<API Root>/api/spi/sale
RiskMgmt
Non-financial transaction. Used for 3DS authentication only or to tokenize a card.
Non-financial
POST
<API Root>/api/spi/riskmgmt
Payment
Payment Completion for
3DS pre-authenticated
sale or authorization
transactions.
Financial
POST
<API Root>/api/spi/payment
Capture
Captures a previously authorized transaction.
Financial
POST
<API Root>/api/capture
Refund
Refunds a previously authorized transaction
Financial
POST
<API Root>/api/refund
Void
Voids an authorization.
Financial
POST
<API Root>/api/void
In general, within the simplified 3DS implementation, the merchant will make two calls to endpoints in the PowerTranz API.
The first request (Auth, Sale, or RiskMgmt) will initiate the authentication process and return an authorization SpiToken for subsequent requests.
If the first request is successful, subsequent requests can  be made to the "Payment", "Capture", "Void" and "Refund" endpoints to either cancel or complete the transaction as required.
A 3D-Secure authentication request is initiated by the merchant using "Auth/Sale/RiskMgmt" REST endpoints with the
3DS flag
enabled.
The "/Auth" or "/Sale" financial request endpoint is called when the merchant
intends
to perform an online financial request after 3DS Authentication. If the Payment completion is successful, an Auth requires a follow-up capture to be sent to complete the transaction. A sale will authorize and flag the transaction to be captured without an additional call.
."/RiskMgmt" non-financial request endpoint is called only when the merchant
intends
to authenticate the cardholder (3DS2 Authentication only). In this case, authentication values returned from payment network, can be used to send financial requests using other endpoints.
Transaction Flow
Step
Description
1.1
The merchant web server displays the finalized shopping cart to the cardholder.
1.2
The cardholder checks out.
1.3
The merchant collects the cardholder payment information and sends an Auth, Sale, or RiskMgmt request (that includes the relevant cardholder and payment details) with the 3DS flag enabled.
1.4
The Powertranz server authenticates the request coming from the merchant, generates a SpiToken, and replies to the merchant server with
RedirectData
and an IsoResponseCode of SP4.  If the request does not pass basic validation an error response will be returned.
1.5
The RedirectData can be found within the response received from the Auth/Sale/RiskMgmt endpoint. The response received contains an HTML form accompanied by JavaScript code. This code is then injected into an iFrame  which resides within the cardholder's browser, to initiate the subsequent steps .The iFrame, functioning within the cardholder's browser, interacts with PowerTranz and the appropriate 3DS servers, depending on the specific type of 3DS authentication that is necessary. Throughout this process, there are two potential scenarios: a fully "Frictionless" flow or the presentation of a challenge window (known as the Challenge flow) to the cardholder. Once the process is successfully completed, the iFrame is redirected to the MerchantResponseUrl, effectively restoring control of the flow to the Merchant application. For a practical example and code implementation, please consult the
Recipe Section
.
1.6
Powertranz responds with the 3DS authentication result to the merchant server via the cardholder browser. Note that this is not a financial transaction and is the result of the 3DS authentication only. If the card does not support 3DS authentication an isoResponseCode of SP1 will be returned .
1.7
Based on the response, the merchant determines if they want to proceed with payment completion. If the merchant chooses to proceed with the transaction, a payment completion is sent using the SpiToken and sending a Payment request. The payment completion needs to be sent within 5 minutes. After 5 minutes, the SpiToken will be unavailable. The authorization request is then sent from the PowerTranz server to the processor and to the issuing bank.
1.8
Powertranz returns the Auth/Sale payment response to the merchant server.
1.9
The merchant server then displays the final results to the cardholder browser. If the merchant originally called a Sale, the financial transaction is now complete, and then, following settlement (not controlled by PowerTranz), the cardholder will be billed, and the merchant account will be credited. If the merchant called an Auth, there will be a hold on funds, but a Capture must be sent when the merchant is ready to finalize the transaction and bill the cardholder.
General SPI Flow
Example
You can use a tool like Postman to call the endpoint with the body you created.
📘
Note !
Make sure to include the
required headers
.
Here is an example of the body that you might use:
If using postman, the variable "{{$guid}}" generates a unique GUID.
JSON
{
"TransactionIdentifier": "{{$guid}}",//GUID needs to be unique example:40511888-ad35-4bba-8dcb-214f493e185c
"TotalAmount": 1,
"CurrencyCode": "840", //Numeric currency code (ISO 4217). 840 = USD
"ThreeDSecure": true,
"Source": {
"CardPan": "4012000000020006", //Test card
"CardCvv": "323",
"CardExpiration": "2310",
"CardholderName": "John Doe"
},
"OrderIdentifier": "INT-{{$guid}}-Orc",
"AddressMatch": false,
"ExtendedData": {
"ThreeDSecure": {
"ChallengeWindowSize": 4,
"ChallengeIndicator": "01"
},
"MerchantResponseUrl": "{{MERCHANT_URL}}" //Please use a valid URL. PowerTranz's servers will send a
//response to the merchant response url. It's a callback URL.
}
}
If the request is successfully validated, it should produce a similar response to this one:
Response
{
"TransactionType": 1,
"Approved": false,
"TransactionIdentifier": "Your GUID from the payload should be reflected here",
"TotalAmount": 1.00,
"CurrencyCode": "840",
"IsoResponseCode": "SP4",
"ResponseMessage": "SPI Preprocessing complete",
"OrderIdentifier": "Your order identifier from the payload should be reflected here",
"RedirectData": "<!DOCTYPE html><html><head></head><body>...</body></html>",
"SpiToken": "SPI TOKEN will be here"
}
The IsoResponseCode SP4, as referenced
here
, lets you know that the SPI Preprocessing was completed. The response generated from the /Auth endpoint will include "RedirectData" and a  "SpiToken" that you will need for subsequent requests.
📘
Note !
It's important to note that the "SpiToken" lives for 5 minutes
Presenting the cardholder with the RedirectData
As step 1.4 (image above) indicated, we must take the RedirectData from the response and present it to the cardholder browser (CHB) inside an iFrame.
We can achieve this by rendering in the cardholder browser the following HTML code.
HTML
<iframe srcdoc="{RedirectData}" frameborder="0" width="100%" height="500"></iframe>
Once the RedirectData has been bound to the Iframe, the process will continue in the context of the Iframe.
The Card Holder may then be challenged (Challenge flow) to add further authentication; at this point, a form will appear in the iFrame, and the Card Holder will enter additional information.
For instance, let's consider the following challenge generated by the test card. In order to proceed, you will need to input the password "3ds2" (without the quotation marks).
When the cardholder completes the challenge, PowerTranz processes it and the response will be sent to the "MerchantResponseUrl" posted originally in spi/Auth payload. the response looks like below
JSON
{
"TransactionType": 1,
"Approved": false,
"TransactionIdentifier": "Your TransactionIdentifier from the payload should be reflected here",
"TotalAmount": 1.00,
"CurrencyCode": "840",
"CardBrand": "Visa",
"IsoResponseCode": "3D0",
"ResponseMessage": "3DS complete",
"RiskManagement": {
"ThreeDSecure": {
"Eci": "05",
"Xid": "dd56a939-08fa-4d18-bd57-64d8094a5606",
"Cavv": "AJkBCQIGiIYplVGQaQaIAAAAAAA=",
"AuthenticationStatus": "Y",
"ProtocolVersion": "2.1.0",
"FingerprintIndicator": "U",
"DsTransId": "838c2d2b-4def-415a-9046-de899b25bb4f",
"ResponseCode": "3D0",
"CardholderInfo": "Additional authentication is needed for this transaction,
'please contact(Issuer Name) at xxx - xxx - xxx'."
//this message needs to be displayed to the cardholder if received
}
},
"PanToken": "1glhritqittv5cslkx5awmljha8cjrntjjnawagki4czpg9qap",
"OrderIdentifier": "Your order identifier from the payload should be reflected here",
"SpiToken": "SPI TOKEN will be here"
}
📘
Note !
If no additional Card Holder input is required (Frictionless flow), the iFrame context will post the Authentication result directly to the Merchant Response URL.
At this stage, we are done with the cardholder browser and are currently located at point 1.6 from the integration flow.
We must now remove the iFrame as its lifespan is intended to be very short-lived and transparent to the cardholder browser.
Please note, iFrames, for security reasons, block multiple things, such as session cookies, etc... So it is essential to include a redirect to exit the iFrame.
For example, the following code would exit out of the "MerchantResponseUrl" in the iFrame to your final result page.
MerchantResponseUrl.html
<script>
window.onload = redirectParent;
function redirectParent() {
window.parent.location = './AuthenticationResult'; //Adjust the page location to your needs
}
</script>
What's next?
If we take a look at the response , it contains an IsoResponseCode of "3D0" ( 3DS authentication completed) , an  AuthenticationStatus of "Y" (Authenticated)  an ECI value of value "05" and a Cavv value . We can interpret this response as successful 3DS authentication . Check the Response and Status Code section for other successful authentication values.
To complete the payment portion of the transaction, merchants should call "/payment" and pass the SpiToken in an HTTP Post request. PowerTranz will send the transaction to the relevant payment network and reply to the merchant.
📘
The payment completion request does not require PowerTranz-PowerTranzId and PowerTranz-PowerTranzPassword values in the header.
📘
The payment completion request will be declined by default if the 3DS authentication is unsuccessful. Consequently, there is no need to initiate the payment completion if the 3DS authentication is unsuccessful.
For this request, the payload is just the SPI Token surrounded by quotes.
JSON
"SPI_TOKEN"
If successful, the response will look like this:
JSON
{
"TransactionType": 1,
"Approved": true,
"AuthorizationCode": "123456",
"TransactionIdentifier": "Your TransactionIdentifier from the payload should be reflected here",
"TotalAmount": 1.00,
"CurrencyCode": "840",
"RRN": "307522590956",
"CardBrand": "Visa",
"IsoResponseCode": "00",
"ResponseMessage": "Transaction is approved",
"PanToken": "1glhritqittv5cslkx5awmljha8cjrntjjnawagki4czpg9qap",
"OrderIdentifier": "Your order identifier from the payload should be reflected here"
}
The above response has approved flag  as true and the IsoResponseCode  is "00"  . We can interpret this response as an approved authorization.
💬 We're here to help!
If you get stuck,
shoot us an email
.

### Code Examples

```
{
    "TransactionIdentifier": "{{$guid}}",//GUID needs to be unique example:40511888-ad35-4bba-8dcb-214f493e185c
    "TotalAmount": 1,
    "CurrencyCode": "840", //Numeric currency code (ISO 4217). 840 = USD 
    "ThreeDSecure": true,
    "Source": {
        "CardPan": "4012000000020006", //Test card
        "CardCvv": "323",
        "CardExpiration": "2310",
        "CardholderName": "John Doe"
    },
    "OrderIdentifier": "INT-{{$guid}}-Orc",
    "AddressMatch": false,
    "ExtendedData": {
        "ThreeDSecure": {
            "ChallengeWindowSize": 4,
            "ChallengeIndicator": "01"
        },
        "MerchantResponseUrl": "{{MERCHANT_URL}}" //Please use a valid URL. PowerTranz's servers will send a 
         //response to the merchant response url. It's a callback URL.
    }
}
```

```
{
    "TransactionIdentifier": "{{$guid}}",//GUID needs to be unique example:40511888-ad35-4bba-8dcb-214f493e185c
    "TotalAmount": 1,
    "CurrencyCode": "840", //Numeric currency code (ISO 4217). 840 = USD 
    "ThreeDSecure": true,
    "Source": {
        "CardPan": "4012000000020006", //Test card
        "CardCvv": "323",
        "CardExpiration": "2310",
        "CardholderName": "John Doe"
    },
    "OrderIdentifier": "INT-{{$guid}}-Orc",
    "AddressMatch": false,
    "ExtendedData": {
        "ThreeDSecure": {
            "ChallengeWindowSize": 4,
            "ChallengeIndicator": "01"
        },
        "MerchantResponseUrl": "{{MERCHANT_URL}}" //Please use a valid URL. PowerTranz's servers will send a 
         //response to the merchant response url. It's a callback URL.
    }
}
```

```
{
    "TransactionType": 1,
    "Approved": false,
    "TransactionIdentifier": "Your GUID from the payload should be reflected here",
    "TotalAmount": 1.00,
    "CurrencyCode": "840",
    "IsoResponseCode": "SP4",
    "ResponseMessage": "SPI Preprocessing complete",
    "OrderIdentifier": "Your order identifier from the payload should be reflected here",
    "RedirectData": "<!DOCTYPE html><html><head></head><body>...</body></html>",
    "SpiToken": "SPI TOKEN will be here"
}
```

```
{
    "TransactionType": 1,
    "Approved": false,
    "TransactionIdentifier": "Your GUID from the payload should be reflected here",
    "TotalAmount": 1.00,
    "CurrencyCode": "840",
    "IsoResponseCode": "SP4",
    "ResponseMessage": "SPI Preprocessing complete",
    "OrderIdentifier": "Your order identifier from the payload should be reflected here",
    "RedirectData": "<!DOCTYPE html><html><head></head><body>...</body></html>",
    "SpiToken": "SPI TOKEN will be here"
}
```

```
<iframe srcdoc="{RedirectData}" frameborder="0" width="100%" height="500"></iframe>
```

```
<iframe srcdoc="{RedirectData}" frameborder="0" width="100%" height="500"></iframe>
```

```
{
    "TransactionType": 1,
    "Approved": false,
    "TransactionIdentifier": "Your TransactionIdentifier from the payload should be reflected here",
    "TotalAmount": 1.00,
    "CurrencyCode": "840",
    "CardBrand": "Visa",
    "IsoResponseCode": "3D0",
    "ResponseMessage": "3DS complete",
    "RiskManagement": {
        "ThreeDSecure": {
            "Eci": "05",
            "Xid": "dd56a939-08fa-4d18-bd57-64d8094a5606",
            "Cavv": "AJkBCQIGiIYplVGQaQaIAAAAAAA=",
            "AuthenticationStatus": "Y",
            "ProtocolVersion": "2.1.0",
            "FingerprintIndicator": "U",
            "DsTransId": "838c2d2b-4def-415a-9046-de899b25bb4f",
            "ResponseCode": "3D0",
            "CardholderInfo": "Additional authentication is needed for this transaction, 
             'please contact(Issuer Name) at xxx - xxx - xxx'." 
              //this message needs to be displayed to the cardholder if received
        }
    },
    "PanToken": "1glhritqittv5cslkx5awmljha8cjrntjjnawagki4czpg9qap",
    "OrderIdentifier": "Your order identifier from the payload should be reflected here",
    "SpiToken": "SPI TOKEN will be here"
}
```

```
{
    "TransactionType": 1,
    "Approved": false,
    "TransactionIdentifier": "Your TransactionIdentifier from the payload should be reflected here",
    "TotalAmount": 1.00,
    "CurrencyCode": "840",
    "CardBrand": "Visa",
    "IsoResponseCode": "3D0",
    "ResponseMessage": "3DS complete",
    "RiskManagement": {
        "ThreeDSecure": {
            "Eci": "05",
            "Xid": "dd56a939-08fa-4d18-bd57-64d8094a5606",
            "Cavv": "AJkBCQIGiIYplVGQaQaIAAAAAAA=",
            "AuthenticationStatus": "Y",
            "ProtocolVersion": "2.1.0",
            "FingerprintIndicator": "U",
            "DsTransId": "838c2d2b-4def-415a-9046-de899b25bb4f",
            "ResponseCode": "3D0",
            "CardholderInfo": "Additional authentication is needed for this transaction, 
             'please contact(Issuer Name) at xxx - xxx - xxx'." 
              //this message needs to be displayed to the cardholder if received
        }
    },
    "PanToken": "1glhritqittv5cslkx5awmljha8cjrntjjnawagki4czpg9qap",
    "OrderIdentifier": "Your order identifier from the payload should be reflected here",
    "SpiToken": "SPI TOKEN will be here"
}
```

```
<script>
window.onload = redirectParent;
function redirectParent() {
window.parent.location = './AuthenticationResult'; //Adjust the page location to your needs
}
</script>
```

```
<script>
window.onload = redirectParent;
function redirectParent() {
window.parent.location = './AuthenticationResult'; //Adjust the page location to your needs
}
</script>
```

```
"SPI_TOKEN"
```

```
"SPI_TOKEN"
```

```
{
    "TransactionType": 1,
    "Approved": true,
    "AuthorizationCode": "123456",
    "TransactionIdentifier": "Your TransactionIdentifier from the payload should be reflected here",
    "TotalAmount": 1.00,
    "CurrencyCode": "840",
    "RRN": "307522590956",
    "CardBrand": "Visa",
    "IsoResponseCode": "00",
    "ResponseMessage": "Transaction is approved",
    "PanToken": "1glhritqittv5cslkx5awmljha8cjrntjjnawagki4czpg9qap",
    "OrderIdentifier": "Your order identifier from the payload should be reflected here"
}
```

```
{
    "TransactionType": 1,
    "Approved": true,
    "AuthorizationCode": "123456",
    "TransactionIdentifier": "Your TransactionIdentifier from the payload should be reflected here",
    "TotalAmount": 1.00,
    "CurrencyCode": "840",
    "RRN": "307522590956",
    "CardBrand": "Visa",
    "IsoResponseCode": "00",
    "ResponseMessage": "Transaction is approved",
    "PanToken": "1glhritqittv5cslkx5awmljha8cjrntjjnawagki4czpg9qap",
    "OrderIdentifier": "Your order identifier from the payload should be reflected here"
}
```

### Tables

| Endpoint | Description | Type | Method | URL |
| --- | --- | --- | --- | --- |
| Alive | Gateway status | Non-financial | GET | <API Root>/api/alive |
| Auth | Performs an authorization securing funds for later capture. | Financial | POST | <API Root>/api/spi/auth |
| Sale | Performs an authorization with capture. | Financial | POST | <API Root>/api/spi/sale |
| RiskMgmt | Non-financial transaction. Used for 3DS authentication only or to tokenize a card. | Non-financial | POST | <API Root>/api/spi/riskmgmt |
| Payment | Payment Completion for3DS pre-authenticatedsale or authorizationtransactions. | Financial | POST | <API Root>/api/spi/payment |
| Capture | Captures a previously authorized transaction. | Financial | POST | <API Root>/api/capture |
| Refund | Refunds a previously authorized transaction | Financial | POST | <API Root>/api/refund |
| Void | Voids an authorization. | Financial | POST | <API Root>/api/void |

| Step | Description |
| --- | --- |
| 1.1 | The merchant web server displays the finalized shopping cart to the cardholder. |
| 1.2 | The cardholder checks out. |
| 1.3 | The merchant collects the cardholder payment information and sends an Auth, Sale, or RiskMgmt request (that includes the relevant cardholder and payment details) with the 3DS flag enabled. |
| 1.4 | The Powertranz server authenticates the request coming from the merchant, generates a SpiToken, and replies to the merchant server withRedirectDataand an IsoResponseCode of SP4.  If the request does not pass basic validation an error response will be returned. |
| 1.5 | The RedirectData can be found within the response received from the Auth/Sale/RiskMgmt endpoint. The response received contains an HTML form accompanied by JavaScript code. This code is then injected into an iFrame  which resides within the cardholder's browser, to initiate the subsequent steps .The iFrame, functioning within the cardholder's browser, interacts with PowerTranz and the appropriate 3DS servers, depending on the specific type of 3DS authentication that is necessary. Throughout this process, there are two potential scenarios: a fully "Frictionless" flow or the presentation of a challenge window (known as the Challenge flow) to the cardholder. Once the process is successfully completed, the iFrame is redirected to the MerchantResponseUrl, effectively restoring control of the flow to the Merchant application. For a practical example and code implementation, please consult theRecipe Section. |
| 1.6 | Powertranz responds with the 3DS authentication result to the merchant server via the cardholder browser. Note that this is not a financial transaction and is the result of the 3DS authentication only. If the card does not support 3DS authentication an isoResponseCode of SP1 will be returned . |
| 1.7 | Based on the response, the merchant determines if they want to proceed with payment completion. If the merchant chooses to proceed with the transaction, a payment completion is sent using the SpiToken and sending a Payment request. The payment completion needs to be sent within 5 minutes. After 5 minutes, the SpiToken will be unavailable. The authorization request is then sent from the PowerTranz server to the processor and to the issuing bank. |
| 1.8 | Powertranz returns the Auth/Sale payment response to the merchant server. |
| 1.9 | The merchant server then displays the final results to the cardholder browser. If the merchant originally called a Sale, the financial transaction is now complete, and then, following settlement (not controlled by PowerTranz), the cardholder will be billed, and the merchant account will be credited. If the merchant called an Auth, there will be a hold on funds, but a Capture must be sent when the merchant is ready to finalize the transaction and bill the cardholder. |


---

## SPI-3DS-Fraud Check

**URL:** https://developer.powertranz.com/docs/spi-3ds-fraud-check-1  
**Path:** `/docs/spi-3ds-fraud-check-1`

Introduction
This document is intended as a resource for developers  to integrate Powertranz into a merchant's website . Tailored to technical audiences, this integration guide explains details about simplified 3DS integration method optimized for executing 3DS e-commerce transactions  with Fraud Check support as an additional security layer.
E-Commerce with 3D-Secure and Fraud Check support
The Powertranz gateway supports EMV 3D-Secure versions 2.x for cardholder authentication, and sends financial requests (authorization, sale, refund, or void) to the payment networks for cardholder authorization .Powertranz Fraud Check service gives Merchants the ability to assess potential risks before advancing with transaction authentication and authorization.
To initiate a 3D-Secure Request with Fraud Check you can call the Auth, Sale, or RiskMgmt API methods with the 3D-Secure flag enabled and Fraud Check flag check enabled,in the same request.
Upon receiving the request, Powertranz will complete request validation and also query the supported version of 3D-Secure . This inquiry is determined by the provided card number as well as the capabilities of the issuing bank maintained by Powertranz. As you are using  simplified 3DS integration method with FraudCheck, Powertranz will connect to the FraudCheck service, and also handle the required interactions for a 3DS 2.0 authentication which may follow a Frictionless flow with/without device fingerprinting ,Challenge Flow with/without device fingerprinting, or if 3DS 2.0 is not supported for the card, the transaction can be processed without authentication.
The PowerTranz server, will notify the merchant with authentication result and merchant will then decide whether or not to proceed with the financial request.
📘
Note !
For
3DS it is required
that the following fields be sent for all 3DS authentication requests:
“CardholderName”
and
“EmailAddress”
and/or
“PhoneNumber”
(one of the two as a minimum)
Available endpoints
Endpoint
Description
Type
Method
URL
Alive
Gateway status
Non-financial
GET
<API Root>/api/alive
Auth
Performs an authorization securing funds for later capture.
Financial
POST
<API Root>/api/spi/auth
Sale
Performs an authorization with capture.
Financial
POST
<API Root>/api/spi/sale
RiskMgmt
Non-financial transaction. Used for 3DS authentication only or to tokenize a card.
Non-financial
POST
<API Root>/api/spi/riskmgmt
Payment
Payment Completion for
3DS pre-authenticated
sale or authorization
transactions.
Financial
POST
<API Root>/api/spi/payment
Capture
Captures a previously authorized transaction.
Financial
POST
<API Root>/api/capture
Refund
Refunds a previously authorized transaction
Financial
POST
<API Root>/api/refund
Void
Void an authorization.
Financial
POST
<API Root>/api/void
In general, within the simplified 3DS implementation, the merchant will make two calls to endpoints in the Powertranz API.
The first request (Auth, Sale, or RiskMgmt) will initiate the FraudCheck + 3DS2 authetication process and return an authorization SpiToken for subsequent requests.
If the first request is successful, subsequent requests can  be made to the "Payment", "Capture", "Void" and "Refund" endpoints to either cancel or complete the transaction as required.
A 3D-Secure authentication request with  Fraud Check support is initiated by the merchant using "Auth/Sale/RiskMgmt" REST endpoints with the
3DS
and
FraudCkeck
flags enabled.
The "/Auth" or "/Sale" financial request endpoint is called when the merchant
intends
to perform an online financial request after 3DS Authentication. If the Payment completion is successful, an Auth requires a follow-up capture to be sent to complete the transaction. A sale will authorize and flag the transaction to be captured without an additional call.
"/RiskMgmt" non-financial request endpoint is called only when the merchant
intends
to perform a Fraud check only and authenticate the cardholder .In this case, authentication values returned from payment network, can be used to send financial requests using other endpoints.
Transaction Flow
Step
Description
1.1
The merchant web server displays the finalized shopping cart to the cardholder.
1.2
The cardholder checks out.
1.3
The merchant sends an Auth, Sale, or RiskMgmt request to the PowerTranz server with the 3DS and FraudCheck flag enabled.
1.4
The Powertranz server, authenticates and validates the request coming from the merchant, generates a SpiToken, and replies to the merchant server with
RedirectData
and an IsoResponseCode of SP4. If the request does not pass basic validation an error response will be returned.
1.5
The RedirectData can be found within the response received from the Auth/Sale/RiskMgmt endpoint. The response received contains an HTML form accompanied by JavaScript code. This code is then injected into an iFrame  which resides within the cardholder's browser, to initiate the subsequent steps .The iFrame, functioning within the cardholder's browser ,facilitates fraud check and interacts with PowerTranz and appropriate 3DS servers, depending on each step and specific type of 3DS authentication.
Throughout this process, there are two potential authentication scenarios: a fully "Frictionless" flow or the presentation of a challenge window (known as the Challenge flow) to the cardholder. Once the process is successfully completed, the iFrame is redirected to the MerchantResponseUrl, effectively restoring control of the flow to the Merchant application. For a practical example and code implementation, please consult the
Recipe Section
.
1.6
Powertranz responds with the 3DS authentication and FraudCheck results to the merchant server via the cardholder browser. Note that this is not a financial transaction and is the result of the 3DS authentication and FraudCheck only.If the card does not support 3DS authentication an isoResponseCode of SP1 will be returned. If the FraudCheck is not successful ( Suspected Fraud ) the 3DS authentication will not be performed and the FraudCheck only result will be returned to the merchant server.
1.7
Based on the response, the merchant determines if they want to proceed with payment completion. If the merchant chooses to proceed with the transaction, a payment completion is sent using the SpiToken and sending a Payment request. The payment completion needs to be sent within 5 minutes. After 5 minutes, the SpiToken will be unavailable. The authorization request is then sent from the Powertranz server to the processor and to the issuing bank.
1.8
Powertranz returns the Auth/Sale payment response to the merchant server.
1.9
The merchant server then displays the final results to the cardholder browser. If the merchant originally called a Sale, the financial transaction is now complete, and then, following settlement (not controlled by PowerTranz), the cardholder will be billed, and the merchant account will be credited. If the merchant called an Auth, there will be a hold on funds, but a Capture must be sent when the merchant is ready to finalize the transaction and bill the cardholder.
General SPI Flow
Example
You can use a tool like Postman to call the endpoint with the body you created.
📘
Requirements
Make sure to include the
required headers
.
Here is an example of the body that you might use:
If using postman, the variable "{{$guid}}" generates a unique GUID.
JSON
{
"TransactionIdentifier": "{{$guid}}",//GUID needs to be unique example:40511888-ad35-4bba-8dcb-214f493e185c
"TotalAmount": 1,
"CurrencyCode": "840", //Numeric currency code (ISO 4217). 840 = USD
"ThreeDSecure": true,
"fraudCheck":true,
"Source": {
"CardPan": "4012000000020006", //Test card
"CardCvv": "323",
"CardExpiration": "2310",
"CardholderName": "John Doe"
},
"OrderIdentifier": "INT-{{$guid}}-Orc",
"AddressMatch": false,
"ExtendedData": {
"ThreeDSecure": {
"ChallengeWindowSize": 4,
"ChallengeIndicator": "01"
},
"MerchantResponseUrl": "{{MERCHANT_URL}}" //Please use a valid URL. PowerTranz's servers will send
//a response to the merchant response url. It's a callback URL.
}
}
If the request is successfully validated, it should produce a similar response to this one:
Response
{
"TransactionType": 1,
"Approved": false,
"TransactionIdentifier": "Your GUID from the payload should be reflected here",
"TotalAmount": 1.00,
"CurrencyCode": "840",
"IsoResponseCode": "SP4",
"ResponseMessage": "SPI Preprocessing complete",
"OrderIdentifier": "Your order identifier from the payload should be reflected here",
"RedirectData": "<!DOCTYPE html><html><head></head><body>...</body></html>",
"SpiToken": "SPI TOKEN will be here"
}
The IsoResponseCode SP4, as referenced
here
, lets you know that the SPI Preprocessing was completed. The response generated from the /Auth endpoint will include "RedirectData" and a  "SpiToken" that you will need for subsequent requests.
📘
Note !
It's important to note that the "SpiToken" lives for 5 minutes
Presenting the cardholder with the RedirectData
As step 1.4 (image above) indicated, we must take the RedirectData from the response and present it to the cardholder browser (CHB) inside an iFrame.
We can achieve this by rendering in the cardholder browser the following HTML code.
HTML
<iframe srcdoc="{RedirectData}" frameborder="0" width="100%" height="500"></iframe>
Once the RedirectData has been bound to the Iframe, the process will continue in the context of the Iframe.
FraudCheck request is submitted from cardholder browser (iFrame) to Fraud Check Service and response is redirected to Powertranz
PowerTranz starts 3DS authentication process and cardholder may then be challenged (Challenge flow ) to add further authentication; at this point, a form will appear in the iFrame, and the Card Holder will enter additional information.
For instance, let's consider the following challenge generated by the test card. In order to proceed, you will need to input the password "3ds2" (without the quotation marks).
When cardholder completes the challenge, PowerTranz processes it and the response will be sent to the "MerchantResponseUrl" posted originally in spi/Auth payload. the response looks like below
JSON
{
"TransactionType": 1,
"Approved": false,
"TransactionIdentifier": "Your Transaction ID",
"TotalAmount": 1.00,
"CurrencyCode": "840",
"CardBrand": "Visa",
"IsoResponseCode": "3D0",
"ResponseMessage": "3DS complete",
"RiskManagement": {
"ThreeDSecure": {
"Eci": "05",
"Cavv": "AJkBCQIGiIYplVGQaQaIAAAAAAA=",
"Xid": "a52657a5-687a-4b69-acc8-116fcaf8b256",
"AuthenticationStatus": "Y",
"ProtocolVersion": "2.1.0",
"FingerprintIndicator": "U",
"DsTransId": "7532f512-eb91-4970-a76b-193af48f8765",
"ResponseCode": "3D0",
"CardholderInfo": "Additional authentication is needed for this transaction, please contact(Issuer Name) at xxx - xxx - xxxx."
},
"FraudCheck": {
"FcProvider": "Kount",
"ResponseCode": "FC0",
"FcResponseCode": "A",
"FcScore": "32",
"FcDetails": {
"ErrorCode": "0",
"Version": "0695",
"Mode": "Q",
"TransactionId": "K8Y00CCN4WVM",
"MerchantId": "240000",
"SessionId": "caa50ab3905a4e46b01778b39052afde",
"OrderNumber": "Your order identifier from the payload should be reflected here",
"Auto": "A",
"Score": "32",
"Geox": "US",
"Brand": "VISA",
"Velo": "0",
"Vmax": "0",
"Network": "A",
"Kaptcha": "Y",
"Proxy": "N",
"Emails": "1",
"HttpCountry": "US",
"TimeZone": "180",
"Cards": "1",
"PcRemote": "N",
"Devices": "1",
"DeviceLayers": "2D5332442A..23EA1C3E4B.88292C253E.174472D91F",
"MobileForwarder": "N",
"VoiceDevice": "N",
"LocalTime": "2023-08-22 13:18",
"FingerPrint": "9F7454A9D7E14EFAB1C66BEAAB0E278D",
"Flash": "N",
"Language": "EN",
"Country": "BM",
"Cookies": "Y",
"MobileDevice": "N",
"Site": "DEFAULT",
"IPAddress": "199.172.239.242",
"IPAddressLatitude": "32.3201",
"IPAddressLongitude": "-64.7376",
"IPAddressCountry": "BM",
"IPAddressRegion": "Hamilton",
"IPAddressCity": "Hamilton",
"IPAddressOrganization": "Logic Communications Ltd",
"DateDeviceFirstSeen": "2023-08-22",
"UserAgentString": "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/112.0.0.0 Safari/537.36",
"DeviceScreenResolution": "1080x1920",
"OS": "Windows 10"
},
"FcTransId": "K8Y00CCN4WVM"
}
},
"PanToken": "87a2c47ikbw9qqv4pda7syb5rgl1qaxnlec2s1w2ag6rmx02r",
"ExternalIdentifier": "Your external identifier from the payload should be reflected here",
"OrderIdentifier": "Your order identifier from the payload should be reflected here",
"SpiToken": "1b24q6x9u2by90vxsohpz6r93t51esecyyakgslzbc388r1nzl-iseenw5eb"
}
📘
Note !
If no additional cardholder input is required (Frictionless flow), the iFrame context will post the Authentication and FraudCheck results directly to the Merchant Response URL.
At this stage, we are done with the cardholder browser and are currently located at point 1.6 from the integration flow.
We must now remove the iFrame as its lifespan is intended to be very short-lived and transparent to the cardholder browser.
Please note, iFrames, for security reasons, block multiple things, such as session cookies, etc... So it is essential to include a redirect to exit the iFrame.
For example, the following code would exit out of the "MerchantResponseUrl" in the iFrame to your final result page.
MerchantResponseUrl.html
<script>
window.onload = redirectParent;
function redirectParent() {
window.parent.location = './AuthenticationResult'; //Adjust the page location to your needs
}
</script>
What's next?
If we take a look at the response , it contains an IsoResponseCode of "3D0" ( 3DS authentication completed) , an  AuthenticationStatus of "Y" (Authenticated),   ECI value of "05" ,Cavv value , and also FcResponseCode as "A" (Approved). We can interpret this response as successful Fraud check and 3DS authentication result . Check the Response and Status Code section for other successful authentication values.
To complete the payment portion of the transaction, merchants should call "/payment" and pass the SpiToken in an HTTP Post request. PowerTranz will send the transaction to the relevant payment network and reply to the merchant.
📘
The payment completion request does not require PowerTranz-PowerTranzId and PowerTranz-PowerTranzPassword values in the header.
📘
The payment completion request will be declined by default if the 3DS authentication is unsuccessful. Consequently, there is no need to initiate the payment completion if the  3DS authentication is unsuccessful.
📘
The payment completion request will be declined by default if the FCResponseCode is D (Declined). Consequently, there is no need to initiate the payment completion if the Fraud Check is unsuccessful.
For this request, the payload is just the SPI Token surrounded by quotes.
JSON
"SPI_TOKEN"
If successful, the response will look like this:
/Payment Response
{
"TransactionType": 1,
"Approved": true,
"AuthorizationCode": "123456",
"TransactionIdentifier": "Your TransactionIdentifier from the payload should be reflected here",
"TotalAmount": 1.00,
"CurrencyCode": "840",
"RRN": "307522590956",
"CardBrand": "Visa",
"IsoResponseCode": "00",
"ResponseMessage": "Transaction is approved",
"PanToken": "1glhritqittv5cs5lkx5awmljha8cjrntjjnawagki4czpg9qap",
"OrderIdentifier": "Your order identifier from the payload should be reflected here"
}
Above response has approved flag  as true and the IsoResponseCode  is "00"  . We can interpret this response as an approved authorization.
💬 We're here to help!
If you get stuck,
shoot us an email
.

### Code Examples

```
{
    "TransactionIdentifier": "{{$guid}}",//GUID needs to be unique example:40511888-ad35-4bba-8dcb-214f493e185c
    "TotalAmount": 1,
    "CurrencyCode": "840", //Numeric currency code (ISO 4217). 840 = USD 
    "ThreeDSecure": true,
  	"fraudCheck":true,
    "Source": {
        "CardPan": "4012000000020006", //Test card
        "CardCvv": "323",
        "CardExpiration": "2310",
        "CardholderName": "John Doe"
    },
    "OrderIdentifier": "INT-{{$guid}}-Orc",
    "AddressMatch": false,
    "ExtendedData": {
        "ThreeDSecure": {
            "ChallengeWindowSize": 4,
            "ChallengeIndicator": "01"
        },
      
        "MerchantResponseUrl": "{{MERCHANT_URL}}" //Please use a valid URL. PowerTranz's servers will send 
          //a response to the merchant response url. It's a callback URL.
    }
}
```

```
{
    "TransactionIdentifier": "{{$guid}}",//GUID needs to be unique example:40511888-ad35-4bba-8dcb-214f493e185c
    "TotalAmount": 1,
    "CurrencyCode": "840", //Numeric currency code (ISO 4217). 840 = USD 
    "ThreeDSecure": true,
  	"fraudCheck":true,
    "Source": {
        "CardPan": "4012000000020006", //Test card
        "CardCvv": "323",
        "CardExpiration": "2310",
        "CardholderName": "John Doe"
    },
    "OrderIdentifier": "INT-{{$guid}}-Orc",
    "AddressMatch": false,
    "ExtendedData": {
        "ThreeDSecure": {
            "ChallengeWindowSize": 4,
            "ChallengeIndicator": "01"
        },
      
        "MerchantResponseUrl": "{{MERCHANT_URL}}" //Please use a valid URL. PowerTranz's servers will send 
          //a response to the merchant response url. It's a callback URL.
    }
}
```

```
{
    "TransactionType": 1,
    "Approved": false,
    "TransactionIdentifier": "Your GUID from the payload should be reflected here",
    "TotalAmount": 1.00,
    "CurrencyCode": "840",
    "IsoResponseCode": "SP4",
    "ResponseMessage": "SPI Preprocessing complete",
    "OrderIdentifier": "Your order identifier from the payload should be reflected here",
    "RedirectData": "<!DOCTYPE html><html><head></head><body>...</body></html>",
    "SpiToken": "SPI TOKEN will be here"
}
```

```
{
    "TransactionType": 1,
    "Approved": false,
    "TransactionIdentifier": "Your GUID from the payload should be reflected here",
    "TotalAmount": 1.00,
    "CurrencyCode": "840",
    "IsoResponseCode": "SP4",
    "ResponseMessage": "SPI Preprocessing complete",
    "OrderIdentifier": "Your order identifier from the payload should be reflected here",
    "RedirectData": "<!DOCTYPE html><html><head></head><body>...</body></html>",
    "SpiToken": "SPI TOKEN will be here"
}
```

```
<iframe srcdoc="{RedirectData}" frameborder="0" width="100%" height="500"></iframe>
```

```
<iframe srcdoc="{RedirectData}" frameborder="0" width="100%" height="500"></iframe>
```

```
{
  "TransactionType": 1,
  "Approved": false,
  "TransactionIdentifier": "Your Transaction ID",
  "TotalAmount": 1.00,
  "CurrencyCode": "840",
  "CardBrand": "Visa",
  "IsoResponseCode": "3D0",
  "ResponseMessage": "3DS complete",
  "RiskManagement": {
    "ThreeDSecure": {
      "Eci": "05",
      "Cavv": "AJkBCQIGiIYplVGQaQaIAAAAAAA=",
      "Xid": "a52657a5-687a-4b69-acc8-116fcaf8b256",
      "AuthenticationStatus": "Y",
      "ProtocolVersion": "2.1.0",
      "FingerprintIndicator": "U",
      "DsTransId": "7532f512-eb91-4970-a76b-193af48f8765",
      "ResponseCode": "3D0",
      "CardholderInfo": "Additional authentication is needed for this transaction, please contact(Issuer Name) at xxx - xxx - xxxx."
    },
    "FraudCheck": {
      "FcProvider": "Kount",
      "ResponseCode": "FC0",
      "FcResponseCode": "A",
      "FcScore": "32",
      "FcDetails": {
        "ErrorCode": "0",
        "Version": "0695",
        "Mode": "Q",
        "TransactionId": "K8Y00CCN4WVM",
        "MerchantId": "240000",
        "SessionId": "caa50ab3905a4e46b01778b39052afde",
        "OrderNumber": "Your order identifier from the payload should be reflected here",
        "Auto": "A",
        "Score": "32",
        "Geox": "US",
        "Brand": "VISA",
        "Velo": "0",
        "Vmax": "0",
        "Network": "A",
        "Kaptcha": "Y",
        "Proxy": "N",
        "Emails": "1",
        "HttpCountry": "US",
        "TimeZone": "180",
        "Cards": "1",
        "PcRemote": "N",
        "Devices": "1",
        "DeviceLayers": "2D5332442A..23EA1C3E4B.88292C253E.174472D91F",
        "MobileForwarder": "N",
        "VoiceDevice": "N",
        "LocalTime": "2023-08-22 13:18",
        "FingerPrint": "9F7454A9D7E14EFAB1C66BEAAB0E278D",
        "Flash": "N",
        "Language": "EN",
        "Country": "BM",
        "Cookies": "Y",
        "MobileDevice": "N",
        "Site": "DEFAULT",
        "IPAddress": "199.172.239.242",
        "IPAddressLatitude": "32.3201",
        "IPAddressLongitude": "-64.7376",
        "IPAddressCountry": "BM",
        "IPAddressRegion": "Hamilton",
        "IPAddressCity": "Hamilton",
        "IPAddressOrganization": "Logic Communications Ltd",
        "DateDeviceFirstSeen": "2023-08-22",
        "UserAgentString": "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/112.0.0.0 Safari/537.36",
        "DeviceScreenResolution": "1080x1920",
        "OS": "Windows 10"
      },
      "FcTransId": "K8Y00CCN4WVM"
    }
  },
  "PanToken": "87a2c47ikbw9qqv4pda7syb5rgl1qaxnlec2s1w2ag6rmx02r",
  "ExternalIdentifier": "Your external identifier from the payload should be reflected here",
  "OrderIdentifier": "Your order identifier from the payload should be reflected here",
  "SpiToken": "1b24q6x9u2by90vxsohpz6r93t51esecyyakgslzbc388r1nzl-iseenw5eb"
}
```

```
{
  "TransactionType": 1,
  "Approved": false,
  "TransactionIdentifier": "Your Transaction ID",
  "TotalAmount": 1.00,
  "CurrencyCode": "840",
  "CardBrand": "Visa",
  "IsoResponseCode": "3D0",
  "ResponseMessage": "3DS complete",
  "RiskManagement": {
    "ThreeDSecure": {
      "Eci": "05",
      "Cavv": "AJkBCQIGiIYplVGQaQaIAAAAAAA=",
      "Xid": "a52657a5-687a-4b69-acc8-116fcaf8b256",
      "AuthenticationStatus": "Y",
      "ProtocolVersion": "2.1.0",
      "FingerprintIndicator": "U",
      "DsTransId": "7532f512-eb91-4970-a76b-193af48f8765",
      "ResponseCode": "3D0",
      "CardholderInfo": "Additional authentication is needed for this transaction, please contact(Issuer Name) at xxx - xxx - xxxx."
    },
    "FraudCheck": {
      "FcProvider": "Kount",
      "ResponseCode": "FC0",
      "FcResponseCode": "A",
      "FcScore": "32",
      "FcDetails": {
        "ErrorCode": "0",
        "Version": "0695",
        "Mode": "Q",
        "TransactionId": "K8Y00CCN4WVM",
        "MerchantId": "240000",
        "SessionId": "caa50ab3905a4e46b01778b39052afde",
        "OrderNumber": "Your order identifier from the payload should be reflected here",
        "Auto": "A",
        "Score": "32",
        "Geox": "US",
        "Brand": "VISA",
        "Velo": "0",
        "Vmax": "0",
        "Network": "A",
        "Kaptcha": "Y",
        "Proxy": "N",
        "Emails": "1",
        "HttpCountry": "US",
        "TimeZone": "180",
        "Cards": "1",
        "PcRemote": "N",
        "Devices": "1",
        "DeviceLayers": "2D5332442A..23EA1C3E4B.88292C253E.174472D91F",
        "MobileForwarder": "N",
        "VoiceDevice": "N",
        "LocalTime": "2023-08-22 13:18",
        "FingerPrint": "9F7454A9D7E14EFAB1C66BEAAB0E278D",
        "Flash": "N",
        "Language": "EN",
        "Country": "BM",
        "Cookies": "Y",
        "MobileDevice": "N",
        "Site": "DEFAULT",
        "IPAddress": "199.172.239.242",
        "IPAddressLatitude": "32.3201",
        "IPAddressLongitude": "-64.7376",
        "IPAddressCountry": "BM",
        "IPAddressRegion": "Hamilton",
        "IPAddressCity": "Hamilton",
        "IPAddressOrganization": "Logic Communications Ltd",
        "DateDeviceFirstSeen": "2023-08-22",
        "UserAgentString": "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/112.0.0.0 Safari/537.36",
        "DeviceScreenResolution": "1080x1920",
        "OS": "Windows 10"
      },
      "FcTransId": "K8Y00CCN4WVM"
    }
  },
  "PanToken": "87a2c47ikbw9qqv4pda7syb5rgl1qaxnlec2s1w2ag6rmx02r",
  "ExternalIdentifier": "Your external identifier from the payload should be reflected here",
  "OrderIdentifier": "Your order identifier from the payload should be reflected here",
  "SpiToken": "1b24q6x9u2by90vxsohpz6r93t51esecyyakgslzbc388r1nzl-iseenw5eb"
}
```

```
<script>
window.onload = redirectParent;
function redirectParent() {
window.parent.location = './AuthenticationResult'; //Adjust the page location to your needs
}
</script>
```

```
<script>
window.onload = redirectParent;
function redirectParent() {
window.parent.location = './AuthenticationResult'; //Adjust the page location to your needs
}
</script>
```

```
"SPI_TOKEN"
```

```
"SPI_TOKEN"
```

```
{
    "TransactionType": 1,
    "Approved": true,
    "AuthorizationCode": "123456",
    "TransactionIdentifier": "Your TransactionIdentifier from the payload should be reflected here",
    "TotalAmount": 1.00,
    "CurrencyCode": "840",
    "RRN": "307522590956",
    "CardBrand": "Visa",
    "IsoResponseCode": "00",
    "ResponseMessage": "Transaction is approved",
    "PanToken": "1glhritqittv5cs5lkx5awmljha8cjrntjjnawagki4czpg9qap",
    "OrderIdentifier": "Your order identifier from the payload should be reflected here"
}
```

```
{
    "TransactionType": 1,
    "Approved": true,
    "AuthorizationCode": "123456",
    "TransactionIdentifier": "Your TransactionIdentifier from the payload should be reflected here",
    "TotalAmount": 1.00,
    "CurrencyCode": "840",
    "RRN": "307522590956",
    "CardBrand": "Visa",
    "IsoResponseCode": "00",
    "ResponseMessage": "Transaction is approved",
    "PanToken": "1glhritqittv5cs5lkx5awmljha8cjrntjjnawagki4czpg9qap",
    "OrderIdentifier": "Your order identifier from the payload should be reflected here"
}
```

### Tables

| Endpoint | Description | Type | Method | URL |
| --- | --- | --- | --- | --- |
| Alive | Gateway status | Non-financial | GET | <API Root>/api/alive |
| Auth | Performs an authorization securing funds for later capture. | Financial | POST | <API Root>/api/spi/auth |
| Sale | Performs an authorization with capture. | Financial | POST | <API Root>/api/spi/sale |
| RiskMgmt | Non-financial transaction. Used for 3DS authentication only or to tokenize a card. | Non-financial | POST | <API Root>/api/spi/riskmgmt |
| Payment | Payment Completion for3DS pre-authenticatedsale or authorizationtransactions. | Financial | POST | <API Root>/api/spi/payment |
| Capture | Captures a previously authorized transaction. | Financial | POST | <API Root>/api/capture |
| Refund | Refunds a previously authorized transaction | Financial | POST | <API Root>/api/refund |
| Void | Void an authorization. | Financial | POST | <API Root>/api/void |

| Step | Description |
| --- | --- |
| 1.1 | The merchant web server displays the finalized shopping cart to the cardholder. |
| 1.2 | The cardholder checks out. |
| 1.3 | The merchant sends an Auth, Sale, or RiskMgmt request to the PowerTranz server with the 3DS and FraudCheck flag enabled. |
| 1.4 | The Powertranz server, authenticates and validates the request coming from the merchant, generates a SpiToken, and replies to the merchant server withRedirectDataand an IsoResponseCode of SP4. If the request does not pass basic validation an error response will be returned. |
| 1.5 | The RedirectData can be found within the response received from the Auth/Sale/RiskMgmt endpoint. The response received contains an HTML form accompanied by JavaScript code. This code is then injected into an iFrame  which resides within the cardholder's browser, to initiate the subsequent steps .The iFrame, functioning within the cardholder's browser ,facilitates fraud check and interacts with PowerTranz and appropriate 3DS servers, depending on each step and specific type of 3DS authentication.Throughout this process, there are two potential authentication scenarios: a fully "Frictionless" flow or the presentation of a challenge window (known as the Challenge flow) to the cardholder. Once the process is successfully completed, the iFrame is redirected to the MerchantResponseUrl, effectively restoring control of the flow to the Merchant application. For a practical example and code implementation, please consult theRecipe Section. |
| 1.6 | Powertranz responds with the 3DS authentication and FraudCheck results to the merchant server via the cardholder browser. Note that this is not a financial transaction and is the result of the 3DS authentication and FraudCheck only.If the card does not support 3DS authentication an isoResponseCode of SP1 will be returned. If the FraudCheck is not successful ( Suspected Fraud ) the 3DS authentication will not be performed and the FraudCheck only result will be returned to the merchant server. |
| 1.7 | Based on the response, the merchant determines if they want to proceed with payment completion. If the merchant chooses to proceed with the transaction, a payment completion is sent using the SpiToken and sending a Payment request. The payment completion needs to be sent within 5 minutes. After 5 minutes, the SpiToken will be unavailable. The authorization request is then sent from the Powertranz server to the processor and to the issuing bank. |
| 1.8 | Powertranz returns the Auth/Sale payment response to the merchant server. |
| 1.9 | The merchant server then displays the final results to the cardholder browser. If the merchant originally called a Sale, the financial transaction is now complete, and then, following settlement (not controlled by PowerTranz), the cardholder will be billed, and the merchant account will be credited. If the merchant called an Auth, there will be a hold on funds, but a Capture must be sent when the merchant is ready to finalize the transaction and bill the cardholder. |


---

## SPI-3DS-Fraud Check-HPP

**URL:** https://developer.powertranz.com/docs/spi-3ds-fraud-check-hpp-1  
**Path:** `/docs/spi-3ds-fraud-check-hpp-1`

Introduction
This document is intended as a resource for developers  to integrate Powertranz into a merchant's website . Tailored to technical audiences, this integration guide explains details about the simplified 3DS integration method optimized for executing 3DS e-commerce transactions via HPP with Fraud Check support, as an additional security layer.
E-Commerce with 3D-Secure and HPP support + Fraud Check
The Powertranz gateway supports EMV 3D-Secure versions 2.x for cardholder authentication, and sends financial requests (authorization, sale, refund, or void) to the payment networks for cardholder authorization .Powertranz Fraud Check service also, gives Merchants the ability to assess potential risks before advancing with transaction authentication and authorization. Adding to this, Powertranz's advanced HPP technology presents a secure avenue to collect payment details, encapsulating a comprehensive and secure transaction experience.
Merchants need to initiate a 3D-Secure Request using the Auth, Sale, or RiskMgmt API methods with the 3D-Secure flag enabled , Fraud Check flag enabled and HPP page details in the request . This will signal Powertranz that you would like to proceed with hosted payment page technology to gather cardholder details and you would like to do a FraudCheck followed by a 3DS authentication.
Upon receiving the request, Powertranz will complete request validation and also query the supported version of 3D-Secure . This inquiry is determined by the provided card number as well as the capabilities of the issuing bank maintained by Powertranz. As you are using  simplified 3DS integration method with HPP and Fraud Check, Powertranz will connect to Fraud Check service, facilitate displaying the HPP form and handle the required interactions for a 3DS 2.0 authentication . The 3DS authentication may follow a Frictionless flow with/without device fingerprinting ,Challenge Flow with/without device fingerprinting, or if 3DS 2.0 is not supported for the card the transaction can be processed without authentication.
After the above steps the Powertranz server, will notify the merchant with authentication result and merchant will then decide whether or not to proceed with the financial request.
Note that if the card is suspected as fraud a 3DS authentication will not be performed.
📘
Note !
For
3DS it is required
that additional fields be sent for all 3DS authentication requests.  Please use HPP Template that supports the following fields:
“CardholderName”
and
“EmailAddress”
and/or
“PhoneNumber”
(one of the two as a minimum)
Available endpoints
Endpoint
Description
Type
Method
URL
Alive
Gateway status
Non-financial
GET
<API Root>/api/alive
Auth
Performs an authorization securing funds for later capture.
Financial
POST
<API Root>/api/spi/auth
Sale
Performs an authorization with capture.
Financial
POST
<API Root>/api/spi/sale
RiskMgmt
Non-financial transaction. Used for 3DS authentication only or to tokenize a card.
Non-financial
POST
<API Root>/api/spi/riskmgmt
Payment
Payment Completion for
3DS pre-authenticated
sale or authorization
transactions.
Financial
POST
<API Root>/api/spi/payment
Capture
Captures a previously authorized transaction.
Financial
POST
<API Root>/api/capture
Refund
Refunds a previously authorized transaction
Financial
POST
<API Root>/api/refund
Void
Void an authorization.
Financial
POST
<API Root>/api/void
In general, within the simplified 3DS implementation, the merchant will make two calls to endpoints in the Powertranz API.
The first request (Auth, Sale, or RiskMgmt) will initiate the Fraud Check and authentication process and return an authorization SpiToken for subsequent requests.
If the first request is successful, subsequent requests can  be made to the "Payment", "Capture", "Void" and "Refund" endpoints to either cancel or complete the transaction as required.
A 3D-Secure authentication request with HPP and Fraud Check support is initiated by the merchant using "Auth/Sale/RiskMgmt" REST endpoints with the
3DS
and
FraudCkeck
flags enabled and including  the
hosted page set and name
The "/Auth" or "/Sale" financial request endpoint is called when the merchant
intends
to perform an online financial request after 3DS Authentication. If the Payment completion is successful, an Auth requires a follow-up capture to be sent to complete the transaction. A sale will authorize and flag the transaction to be captured without an additional call.
"/RiskMgmt" non-financial request endpoint is called only when the merchant
intends
to perform a Fraud Check and authenticate the cardholder (3DS2 Authentication only). In this case, authentication values returned from payment network, can be used to send financial requests using other endpoints.
📘
Note !
The hosted page is created using the Powertranz merchant portal. Please contact our
support team
for details.
Transaction Flow
Step
Description
1.1
The merchant web server displays the finalized shopping cart to the cardholder.
1.2
The cardholder checks out.
1.3
The merchant sends an Auth, Sale, or RiskMgmt request to the PowerTranz server with the 3DS and FraudCheck flag enabled, which includes a
hosted  page set and name
. The relevant cardholder and payment details will be collected on the hosted page.
1.4
The Powertranz server, authenticates and validates the request coming from the merchant, generates a SpiToken, and replies to the merchant server with
RedirectData
and an IsoResponseCode of SP4. If the request does not pass basic validation an error response will be returned.
1.5
The RedirectData can be found within the response received from the Auth/Sale/RiskMgmt endpoint. The response received contains an HTML form accompanied by JavaScript code. This code is then injected into an iFrame  which resides within the cardholder's browser, to initiate the subsequent steps .The iFrame, functioning within the cardholder's browser displays the HPP form,facilitates Fraud Check, interacts with Powertranz and appropriate 3DS servers, depending on each step and specific type of 3DS authentication.
Throughout this process, there are two potential authentication scenarios: a fully "Frictionless" flow or the presentation of a challenge window (known as the Challenge flow) to the cardholder. Once the process is successfully completed, the iFrame is redirected to the MerchantResponseUrl, effectively restoring control of the flow to the Merchant application. For a practical example and code implementation, please consult the
Recipe Section
.
1.6
Powertranz responds with the 3DS authentication and FraudCheck results to the merchant server via the cardholder browser. Note that this is not a financial transaction and is the result of the 3DS authentication and FraudCheck only. If the card does not support 3DS authentication an isoResponseCode of SP1 will be returned .If the FraudCheck is not successful ( Suspected Fraud ) the 3DS authentication will not be performed and the FraudCheck only result will be returned to the merchant server.
1.7
Based on the response, the merchant determines if they want to proceed with payment completion. If the merchant chooses to proceed with the transaction, a payment completion is sent using the SpiToken and sending a Payment request. The payment completion needs to be sent within 5 minutes. After 5 minutes, the SpiToken will be unavailable. The authorization request is then sent from the PowerTranz server to the processor and to the issuing bank.
1.8
Powertranz returns the Auth/Sale payment response to the merchant server.
1.9
The merchant server then displays the final results to the cardholder browser. If the merchant originally called a Sale, the financial transaction is now complete, and then, following settlement (not controlled by Powertranz), the cardholder will be billed, and the merchant account will be credited. If the merchant called an Auth, there will be a hold on funds, but a Capture must be sent when the merchant is ready to finalize the transaction and bill the cardholder.
General SPI Flow
Example
You can use a tool like Postman to call the endpoint with the body you created.
📘
Requirements
Make sure to include the
required headers
.
Here is an example of the body that you might use:
If using postman, the variable "{{$guid}}" generates a unique GUID.
JSON
{
"TransactionIdentifier": "{{$guid}}", //GUID needs to be unique example: 40511888-ad35-4bba-8dcb-214f493e185c
"TotalAmount": 1,
"CurrencyCode": "840", //Numeric currency code (ISO 4217). 840 = USD
"ThreeDSecure": true,
"fraudCheck":true,
"OrderIdentifier": "INT-{{$guid}}-Orc",
"AddressMatch": false,
"ExtendedData": {
"ThreeDSecure": {
"ChallengeWindowSize": 4,
"ChallengeIndicator": "01"
},
"HostedPage": {
"PageSet": "YourPageSet",
"PageName": "YourPageName"
},
"MerchantResponseUrl": "{{MERCHANT_URL}}" //Please use a valid URL. PowerTranz's servers will send
//a response to the merchant response url. It's a callback URL.
}
}
📘
Important!
Pages created in Powertranz Merchant Portal
MUST
contain the ‘PTZ/’ prefix in the
Page Set
request. If this prefix is missing, the transaction will fail, and the Hosted Payment Page will not be loaded correctly.
If the request is successfully validated, it should produce a similar response to this one:
Response
{
"TransactionType": 1,
"Approved": false,
"TransactionIdentifier": "Your GUID from the payload should be reflected here",
"TotalAmount": 1.00,
"CurrencyCode": "840",
"IsoResponseCode": "SP4",
"ResponseMessage": "SPI Preprocessing complete",
"OrderIdentifier": "Your order identifier from the payload should be reflected here",
"RedirectData": "<!DOCTYPE html><html><head></head><body>...</body></html>",
"SpiToken": "SPI TOKEN will be here"
}
The IsoResponseCode SP4, as referenced
here
, lets you know that the SPI Preprocessing was completed. The response generated from the /Auth endpoint will include "RedirectData" and a  "SpiToken" that you will need for subsequent requests.
📘
Note !
It's important to note that the "SpiToken" lives for 5 minutes
Presenting the cardholder with the RedirectData
As step 1.4 (image above) indicated, we must take the RedirectData from the response and present it to the cardholder browser (CHB) inside an iFrame.
We can achieve this by rendering in the cardholder browser the following HTML code.
HTML
<iframe srcdoc="{RedirectData}" frameborder="0" width="100%" height="500"></iframe>
Once the RedirectData has been bound to the Iframe, the process will continue in the context of the Iframe.
HPP form will appear in the iFrame, and the Card Holder will enter credit card details and billing information
Once the Card Holder enters the required information and confirms payment, the iFrame context will post details to Powertranz.
FraudCheck request is submitted form card holder browser (iFrame) to Fraud Service and response is redirects to Powertranz
Powertranz starts 3DS authentication process and the cardholder may  be challenged (Challenge flow ) to add further authentication; at this point, a form will appear in the iFrame, and the cardholder will enter additional information.
For instance, let's consider the following challenge generated by the test card. In order to proceed, you will need to input the password "3ds2" (without the quotation marks).
When cardholder completes the challenge, Powertranz processes it and the response will be sent to the "MerchantResponseUrl" posted originally in spi/Auth payload. the response looks like below
JSON
{
"TransactionType": 1,
"Approved": false,
"TransactionIdentifier": "Your Transaction ID",
"TotalAmount": 1.00,
"CurrencyCode": "840",
"CardBrand": "Visa",
"IsoResponseCode": "3D0",
"ResponseMessage": "3DS complete",
"RiskManagement": {
"ThreeDSecure": {
"Eci": "05",
"Cavv": "AJkBCQIGiIYplVGQaQaIAAAAAAA=",
"Xid": "a52657a5-687a-4b69-acc8-116fcaf8b256",
"AuthenticationStatus": "Y",
"ProtocolVersion": "2.1.0",
"FingerprintIndicator": "U",
"DsTransId": "7532f512-eb91-4970-a76b-193af48f8765",
"ResponseCode": "3D0",
"CardholderInfo": "Additional authentication is needed for this transaction,
'please contact(Issuer Name) at xxx - xxx - xxxx.'"
},
"FraudCheck": {
"FcProvider": "Kount",
"ResponseCode": "FC0",
"FcResponseCode": "A",
"FcScore": "32",
"FcDetails": {
"ErrorCode": "0",
"Version": "0695",
"Mode": "Q",
"TransactionId": "K8Y00CCN4WVM",
"MerchantId": "240000",
"SessionId": "caa50ab3905a4e46b01778b39052afde",
"OrderNumber": "Your order identifier from the payload should be reflected here",
"Auto": "A",
"Score": "32",
"Geox": "US",
"Brand": "VISA",
"Velo": "0",
"Vmax": "0",
"Network": "A",
"Kaptcha": "Y",
"Proxy": "N",
"Emails": "1",
"HttpCountry": "US",
"TimeZone": "180",
"Cards": "1",
"PcRemote": "N",
"Devices": "1",
"DeviceLayers": "2D5332442A..23EA1C3E4B.88292C253E.174472D91F",
"MobileForwarder": "N",
"VoiceDevice": "N",
"LocalTime": "2023-08-22 13:18",
"FingerPrint": "9F7454A9D7E14EFAB1C66BEAAB0E278D",
"Flash": "N",
"Language": "EN",
"Country": "BM",
"Cookies": "Y",
"MobileDevice": "N",
"Site": "DEFAULT",
"IPAddress": "192.172.249.242",
"IPAddressLatitude": "32.3201",
"IPAddressLongitude": "-64.7376",
"IPAddressCountry": "BM",
"IPAddressRegion": "Hamilton",
"IPAddressCity": "Hamilton",
"IPAddressOrganization": "Comm Ltd",
"DateDeviceFirstSeen": "2023-08-22",
"UserAgentString": "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko)
'Chrome/112.0.0.0 Safari/537.36'",
"DeviceScreenResolution": "1080x1920",
"OS": "Windows 10"
},
"FcTransId": "K8Y00CCN4WVM"
}
},
"PanToken": "87a2c47ikbw9qqv4pda7syb5rgl1qaxnlec2s1w2ag6rmx02r",
"ExternalIdentifier": "Your external identifier from the payload should be reflected here",
"OrderIdentifier": "Your order identifier from the payload should be reflected here",
"SpiToken": "1b24q6x9u42by90vxsohpz6r93t51esecyyakgslzbc388r1nzl-iseenw5eb"
}
📘
Note !
If no additional cardholder input is required (Frictionless flow), the iFrame context will post the Authentication and FraudCheck results directly to the Merchant Response URL.
At this stage, we are done with the cardholder browser and are currently located at point 1.6 from the integration flow.
We must now remove the iFrame as its lifespan is intended to be very short-lived and transparent to the cardholder browser.
Please note, iFrames, for security reasons, block multiple things, such as session cookies, etc... So it is essential to include a redirect to exit the iFrame.
For example, the following code would exit out of the "MerchantResponseUrl" in the iFrame to your final result page.
MerchantResponseUrl.html
<script>
window.onload = redirectParent;
function redirectParent() {
window.parent.location = './AuthenticationResult'; //Adjust the page location to your needs
}
</script>
What's next?
If we take a look at the response , it contains an IsoResponseCode of "3D0" ( 3DS authentication completed) , an  AuthenticationStatus of "Y" (Authenticated) , ECI value of "05" , Cavv value and also FcResponseCode as "A" (Approved) We can interpret this response as successful Fraud check and 3DS authentication result . Check the Response and Status Code section for other successful authentication values.
To complete the payment portion of the transaction, merchants should call "/payment" and pass the SpiToken in an HTTP Post request. Powertranz will send the transaction to the relevant payment network and reply to the merchant.
📘
The payment completion request does not require PowerTranz-PowerTranzId and PowerTranz-PowerTranzPassword values in the header
📘
The payment completion request will be declined by default if the 3DS authentication is unsuccessful. Consequently, there is no need to initiate the payment completion if the  3DS authentication is unsuccessful.
📘
The payment completion request will be declined by default if the FCResponseCode is D (Declined). Consequently, there is no need to initiate the payment completion if the Fraud Check is unsuccessful.
For this request, the payload is just the SPI Token surrounded by quotes.
JSON
"SPI_TOKEN"
If successful, the response will look like this:
/Payment Response
{
"TransactionType": 1,
"Approved": true,
"AuthorizationCode": "123456",
"TransactionIdentifier": "Your TransactionIdentifier from the payload should be reflected here",
"TotalAmount": 1.00,
"CurrencyCode": "840",
"RRN": "307522590956",
"CardBrand": "Visa",
"IsoResponseCode": "00",
"ResponseMessage": "Transaction is approved",
"PanToken": "1glhritqittv5cslkx5awmljha8cjrntjjnawagki4czpg9qap",
"OrderIdentifier": "Your order identifier from the payload should be reflected here"
}
Above response has approved flag as true and the IsoResponseCode  is "00"  . We can interpret this response as an approved authorization.
💬 We're here to help!
If you get stuck,
shoot us an email
.

### Code Examples

```
{
    "TransactionIdentifier": "{{$guid}}", //GUID needs to be unique example: 40511888-ad35-4bba-8dcb-214f493e185c
    "TotalAmount": 1,
    "CurrencyCode": "840", //Numeric currency code (ISO 4217). 840 = USD 
    "ThreeDSecure": true,
  	"fraudCheck":true,
    "OrderIdentifier": "INT-{{$guid}}-Orc",
    "AddressMatch": false,
    "ExtendedData": {
        "ThreeDSecure": {
            "ChallengeWindowSize": 4,
            "ChallengeIndicator": "01"
        },
      "HostedPage": {
            "PageSet": "YourPageSet",
            "PageName": "YourPageName"
        },
        "MerchantResponseUrl": "{{MERCHANT_URL}}" //Please use a valid URL. PowerTranz's servers will send 
         //a response to the merchant response url. It's a callback URL.
    }
}
```

```
{
    "TransactionIdentifier": "{{$guid}}", //GUID needs to be unique example: 40511888-ad35-4bba-8dcb-214f493e185c
    "TotalAmount": 1,
    "CurrencyCode": "840", //Numeric currency code (ISO 4217). 840 = USD 
    "ThreeDSecure": true,
  	"fraudCheck":true,
    "OrderIdentifier": "INT-{{$guid}}-Orc",
    "AddressMatch": false,
    "ExtendedData": {
        "ThreeDSecure": {
            "ChallengeWindowSize": 4,
            "ChallengeIndicator": "01"
        },
      "HostedPage": {
            "PageSet": "YourPageSet",
            "PageName": "YourPageName"
        },
        "MerchantResponseUrl": "{{MERCHANT_URL}}" //Please use a valid URL. PowerTranz's servers will send 
         //a response to the merchant response url. It's a callback URL.
    }
}
```

```
{
    "TransactionType": 1,
    "Approved": false,
    "TransactionIdentifier": "Your GUID from the payload should be reflected here",
    "TotalAmount": 1.00,
    "CurrencyCode": "840",
    "IsoResponseCode": "SP4",
    "ResponseMessage": "SPI Preprocessing complete",
    "OrderIdentifier": "Your order identifier from the payload should be reflected here",
    "RedirectData": "<!DOCTYPE html><html><head></head><body>...</body></html>",
    "SpiToken": "SPI TOKEN will be here"
}
```

```
{
    "TransactionType": 1,
    "Approved": false,
    "TransactionIdentifier": "Your GUID from the payload should be reflected here",
    "TotalAmount": 1.00,
    "CurrencyCode": "840",
    "IsoResponseCode": "SP4",
    "ResponseMessage": "SPI Preprocessing complete",
    "OrderIdentifier": "Your order identifier from the payload should be reflected here",
    "RedirectData": "<!DOCTYPE html><html><head></head><body>...</body></html>",
    "SpiToken": "SPI TOKEN will be here"
}
```

```
<iframe srcdoc="{RedirectData}" frameborder="0" width="100%" height="500"></iframe>
```

```
<iframe srcdoc="{RedirectData}" frameborder="0" width="100%" height="500"></iframe>
```

```
{
  "TransactionType": 1,
  "Approved": false,
  "TransactionIdentifier": "Your Transaction ID",
  "TotalAmount": 1.00,
  "CurrencyCode": "840",
  "CardBrand": "Visa",
  "IsoResponseCode": "3D0",
  "ResponseMessage": "3DS complete",
  "RiskManagement": {
    "ThreeDSecure": {
      "Eci": "05",
      "Cavv": "AJkBCQIGiIYplVGQaQaIAAAAAAA=",
      "Xid": "a52657a5-687a-4b69-acc8-116fcaf8b256",
      "AuthenticationStatus": "Y",
      "ProtocolVersion": "2.1.0",
      "FingerprintIndicator": "U",
      "DsTransId": "7532f512-eb91-4970-a76b-193af48f8765",
      "ResponseCode": "3D0",
      "CardholderInfo": "Additional authentication is needed for this transaction, 
      'please contact(Issuer Name) at xxx - xxx - xxxx.'"
    },
    "FraudCheck": {
      "FcProvider": "Kount",
      "ResponseCode": "FC0",
      "FcResponseCode": "A",
      "FcScore": "32",
      "FcDetails": {
        "ErrorCode": "0",
        "Version": "0695",
        "Mode": "Q",
        "TransactionId": "K8Y00CCN4WVM",
        "MerchantId": "240000",
        "SessionId": "caa50ab3905a4e46b01778b39052afde",
        "OrderNumber": "Your order identifier from the payload should be reflected here",
        "Auto": "A",
        "Score": "32",
        "Geox": "US",
        "Brand": "VISA",
        "Velo": "0",
        "Vmax": "0",
        "Network": "A",
        "Kaptcha": "Y",
        "Proxy": "N",
        "Emails": "1",
        "HttpCountry": "US",
        "TimeZone": "180",
        "Cards": "1",
        "PcRemote": "N",
        "Devices": "1",
        "DeviceLayers": "2D5332442A..23EA1C3E4B.88292C253E.174472D91F",
        "MobileForwarder": "N",
        "VoiceDevice": "N",
        "LocalTime": "2023-08-22 13:18",
        "FingerPrint": "9F7454A9D7E14EFAB1C66BEAAB0E278D",
        "Flash": "N",
        "Language": "EN",
        "Country": "BM",
        "Cookies": "Y",
        "MobileDevice": "N",
        "Site": "DEFAULT",
        "IPAddress": "192.172.249.242",
        "IPAddressLatitude": "32.3201",
        "IPAddressLongitude": "-64.7376",
        "IPAddressCountry": "BM",
        "IPAddressRegion": "Hamilton",
        "IPAddressCity": "Hamilton",
        "IPAddressOrganization": "Comm Ltd",
        "DateDeviceFirstSeen": "2023-08-22",
        "UserAgentString": "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko)
          'Chrome/112.0.0.0 Safari/537.36'",
        "DeviceScreenResolution": "1080x1920",
        "OS": "Windows 10"
      },
      "FcTransId": "K8Y00CCN4WVM"
    }
  },
  "PanToken": "87a2c47ikbw9qqv4pda7syb5rgl1qaxnlec2s1w2ag6rmx02r",
  "ExternalIdentifier": "Your external identifier from the payload should be reflected here",
  "OrderIdentifier": "Your order identifier from the payload should be reflected here",
  "SpiToken": "1b24q6x9u42by90vxsohpz6r93t51esecyyakgslzbc388r1nzl-iseenw5eb"
}
```

```
{
  "TransactionType": 1,
  "Approved": false,
  "TransactionIdentifier": "Your Transaction ID",
  "TotalAmount": 1.00,
  "CurrencyCode": "840",
  "CardBrand": "Visa",
  "IsoResponseCode": "3D0",
  "ResponseMessage": "3DS complete",
  "RiskManagement": {
    "ThreeDSecure": {
      "Eci": "05",
      "Cavv": "AJkBCQIGiIYplVGQaQaIAAAAAAA=",
      "Xid": "a52657a5-687a-4b69-acc8-116fcaf8b256",
      "AuthenticationStatus": "Y",
      "ProtocolVersion": "2.1.0",
      "FingerprintIndicator": "U",
      "DsTransId": "7532f512-eb91-4970-a76b-193af48f8765",
      "ResponseCode": "3D0",
      "CardholderInfo": "Additional authentication is needed for this transaction, 
      'please contact(Issuer Name) at xxx - xxx - xxxx.'"
    },
    "FraudCheck": {
      "FcProvider": "Kount",
      "ResponseCode": "FC0",
      "FcResponseCode": "A",
      "FcScore": "32",
      "FcDetails": {
        "ErrorCode": "0",
        "Version": "0695",
        "Mode": "Q",
        "TransactionId": "K8Y00CCN4WVM",
        "MerchantId": "240000",
        "SessionId": "caa50ab3905a4e46b01778b39052afde",
        "OrderNumber": "Your order identifier from the payload should be reflected here",
        "Auto": "A",
        "Score": "32",
        "Geox": "US",
        "Brand": "VISA",
        "Velo": "0",
        "Vmax": "0",
        "Network": "A",
        "Kaptcha": "Y",
        "Proxy": "N",
        "Emails": "1",
        "HttpCountry": "US",
        "TimeZone": "180",
        "Cards": "1",
        "PcRemote": "N",
        "Devices": "1",
        "DeviceLayers": "2D5332442A..23EA1C3E4B.88292C253E.174472D91F",
        "MobileForwarder": "N",
        "VoiceDevice": "N",
        "LocalTime": "2023-08-22 13:18",
        "FingerPrint": "9F7454A9D7E14EFAB1C66BEAAB0E278D",
        "Flash": "N",
        "Language": "EN",
        "Country": "BM",
        "Cookies": "Y",
        "MobileDevice": "N",
        "Site": "DEFAULT",
        "IPAddress": "192.172.249.242",
        "IPAddressLatitude": "32.3201",
        "IPAddressLongitude": "-64.7376",
        "IPAddressCountry": "BM",
        "IPAddressRegion": "Hamilton",
        "IPAddressCity": "Hamilton",
        "IPAddressOrganization": "Comm Ltd",
        "DateDeviceFirstSeen": "2023-08-22",
        "UserAgentString": "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko)
          'Chrome/112.0.0.0 Safari/537.36'",
        "DeviceScreenResolution": "1080x1920",
        "OS": "Windows 10"
      },
      "FcTransId": "K8Y00CCN4WVM"
    }
  },
  "PanToken": "87a2c47ikbw9qqv4pda7syb5rgl1qaxnlec2s1w2ag6rmx02r",
  "ExternalIdentifier": "Your external identifier from the payload should be reflected here",
  "OrderIdentifier": "Your order identifier from the payload should be reflected here",
  "SpiToken": "1b24q6x9u42by90vxsohpz6r93t51esecyyakgslzbc388r1nzl-iseenw5eb"
}
```

```
<script>
window.onload = redirectParent;
function redirectParent() {
window.parent.location = './AuthenticationResult'; //Adjust the page location to your needs
}
</script>
```

```
<script>
window.onload = redirectParent;
function redirectParent() {
window.parent.location = './AuthenticationResult'; //Adjust the page location to your needs
}
</script>
```

```
"SPI_TOKEN"
```

```
"SPI_TOKEN"
```

```
{
    "TransactionType": 1,
    "Approved": true,
    "AuthorizationCode": "123456",
    "TransactionIdentifier": "Your TransactionIdentifier from the payload should be reflected here",
    "TotalAmount": 1.00,
    "CurrencyCode": "840",
    "RRN": "307522590956",
    "CardBrand": "Visa",
    "IsoResponseCode": "00",
    "ResponseMessage": "Transaction is approved",
    "PanToken": "1glhritqittv5cslkx5awmljha8cjrntjjnawagki4czpg9qap",
    "OrderIdentifier": "Your order identifier from the payload should be reflected here"
}
```

```
{
    "TransactionType": 1,
    "Approved": true,
    "AuthorizationCode": "123456",
    "TransactionIdentifier": "Your TransactionIdentifier from the payload should be reflected here",
    "TotalAmount": 1.00,
    "CurrencyCode": "840",
    "RRN": "307522590956",
    "CardBrand": "Visa",
    "IsoResponseCode": "00",
    "ResponseMessage": "Transaction is approved",
    "PanToken": "1glhritqittv5cslkx5awmljha8cjrntjjnawagki4czpg9qap",
    "OrderIdentifier": "Your order identifier from the payload should be reflected here"
}
```

### Tables

| Endpoint | Description | Type | Method | URL |
| --- | --- | --- | --- | --- |
| Alive | Gateway status | Non-financial | GET | <API Root>/api/alive |
| Auth | Performs an authorization securing funds for later capture. | Financial | POST | <API Root>/api/spi/auth |
| Sale | Performs an authorization with capture. | Financial | POST | <API Root>/api/spi/sale |
| RiskMgmt | Non-financial transaction. Used for 3DS authentication only or to tokenize a card. | Non-financial | POST | <API Root>/api/spi/riskmgmt |
| Payment | Payment Completion for
3DS pre-authenticated
sale or authorization
transactions. | Financial | POST | <API Root>/api/spi/payment |
| Capture | Captures a previously authorized transaction. | Financial | POST | <API Root>/api/capture |
| Refund | Refunds a previously authorized transaction | Financial | POST | <API Root>/api/refund |
| Void | Void an authorization. | Financial | POST | <API Root>/api/void |

| Step | Description |
| --- | --- |
| 1.1 | The merchant web server displays the finalized shopping cart to the cardholder. |
| 1.2 | The cardholder checks out. |
| 1.3 | The merchant sends an Auth, Sale, or RiskMgmt request to the PowerTranz server with the 3DS and FraudCheck flag enabled, which includes ahosted  page set and name. The relevant cardholder and payment details will be collected on the hosted page. |
| 1.4 | The Powertranz server, authenticates and validates the request coming from the merchant, generates a SpiToken, and replies to the merchant server withRedirectDataand an IsoResponseCode of SP4. If the request does not pass basic validation an error response will be returned. |
| 1.5 | The RedirectData can be found within the response received from the Auth/Sale/RiskMgmt endpoint. The response received contains an HTML form accompanied by JavaScript code. This code is then injected into an iFrame  which resides within the cardholder's browser, to initiate the subsequent steps .The iFrame, functioning within the cardholder's browser displays the HPP form,facilitates Fraud Check, interacts with Powertranz and appropriate 3DS servers, depending on each step and specific type of 3DS authentication.Throughout this process, there are two potential authentication scenarios: a fully "Frictionless" flow or the presentation of a challenge window (known as the Challenge flow) to the cardholder. Once the process is successfully completed, the iFrame is redirected to the MerchantResponseUrl, effectively restoring control of the flow to the Merchant application. For a practical example and code implementation, please consult theRecipe Section. |
| 1.6 | Powertranz responds with the 3DS authentication and FraudCheck results to the merchant server via the cardholder browser. Note that this is not a financial transaction and is the result of the 3DS authentication and FraudCheck only. If the card does not support 3DS authentication an isoResponseCode of SP1 will be returned .If the FraudCheck is not successful ( Suspected Fraud ) the 3DS authentication will not be performed and the FraudCheck only result will be returned to the merchant server. |
| 1.7 | Based on the response, the merchant determines if they want to proceed with payment completion. If the merchant chooses to proceed with the transaction, a payment completion is sent using the SpiToken and sending a Payment request. The payment completion needs to be sent within 5 minutes. After 5 minutes, the SpiToken will be unavailable. The authorization request is then sent from the PowerTranz server to the processor and to the issuing bank. |
| 1.8 | Powertranz returns the Auth/Sale payment response to the merchant server. |
| 1.9 | The merchant server then displays the final results to the cardholder browser. If the merchant originally called a Sale, the financial transaction is now complete, and then, following settlement (not controlled by Powertranz), the cardholder will be billed, and the merchant account will be credited. If the merchant called an Auth, there will be a hold on funds, but a Capture must be sent when the merchant is ready to finalize the transaction and bill the cardholder. |


---

## SPI-3DS-HPP

**URL:** https://developer.powertranz.com/docs/spi-3ds-hpp-1  
**Path:** `/docs/spi-3ds-hpp-1`

Introduction
This document is intended as a resource for developers seeking to integrate Powertranz payment processing functionalities into a merchant's website infrastructure. Tailored to technical audiences, this integration guide delves into the intricacies of a simplified 3DS integration method optimized for executing 3DS e-commerce transactions via HPP
E-Commerce with 3D-Secure and HPP support
The Powertranz gateway supports EMV 3D-Secure versions 2.x for cardholder authentication and sends financial requests (authorization, sale, refund, or void) to the payment networks for cardholder authorization.
A 3D-Secure Request is initiated using the Auth, Sale, or RiskMgmt API methods with the 3D-Secure flag enabled. PowerTranz will query the supported version of 3D-Secure based on the provided card number and the issuing bank's capabilities. The simplified 3DS integration method will handle the required interactions for a 3DS 2.0 authentication which may follow a Frictionless flow with/without device fingerprinting ,Challenge Flow with/without device fingerprinting, or if 3DS 2.0 is not supported for the card the transaction can be processed without authentication.
Powertranz hosted payment page (HPP) technology offers a range of benefits for businesses integrating payment processing :it securely handles payment data on external servers, simplifies PCI compliance, reduces fraud risk and supports 3D Secure .
To complete a 3D secure authenticated financial request, there will be an authentication request followed by a payment completion depending on the authentication result. The customer enters their payment information, such as credit card details, billing address, and any other required data on the hosted payment page, and the payment information entered by the customer is securely transmitted to the Powertranz for processing. The authentication request is processed transparently by the Powertranz server, which will notify the merchant with the 3D-Secure authentication result. The merchant will then decide whether or not to proceed with the financial request.
📘
Note !
For
3DS it is required
that additional fields be sent for all 3DS authentication requests.  Please use HPP Template that supports the following fields:
“CardholderName”
and
“EmailAddress”
and/or
“PhoneNumber”
(one of the two as a minimum)
Available endpoints
Endpoint
Description
Type
Method
URL
Alive
Gateway status
Non-financial
GET
<API Root>/api/alive
Auth
Performs an authorization securing funds for later capture.
Financial
POST
<API Root>/api/spi/auth
Sale
Performs an authorization with capture.
Financial
POST
<API Root>/api/spi/sale
RiskMgmt
Non-financial transaction. Used for 3DS authentication only or to tokenize a card.
Non-financial
POST
<API Root>/api/spi/riskmgmt
Payment
Payment Completion for
3DS pre-authenticated
sale or authorization
transactions.
Financial
POST
<API Root>/api/spi/payment
Capture
Captures a previously authorized transaction.
Financial
POST
<API Root>/api/capture
Refund
Refunds a previously authorized transaction
Financial
POST
<API Root>/api/refund
Void
Void an authorization.
Financial
POST
<API Root>/api/void
In general, within the simplified 3DS implementation, the merchant will make two calls to endpoints in the Powertranz API.
The first request (Auth, Sale, or RiskMgmt) will initiate the authentication process and return an authorization SpiToken for subsequent requests.
If the first request is successful, subsequent requests can  be made to the "Payment", "Capture", "Void" and "Refund" endpoints to either cancel or complete the transaction as required.
A 3D-Secure authentication request with HPP support is initiated by the merchant using "Auth/Sale/RiskMgmt" REST endpoints with the
3DS flag
enabled and including
hosted page set and name
The "/Auth" or "/Sale" financial request endpoint is called when the merchant
intends
to perform an online financial request after 3DS Authentication. If the Payment completion is successful, an Auth requires a follow-up capture to be sent to complete the transaction. A sale will authorize and flag the transaction to be captured without an additional call.
."/RiskMgmt" non-financial request endpoint is called only when the merchant
intends
to authenticate the cardholder (3DS2 Authentication only). In this case, authentication values returned from payment network, can be used to send financial requests using other endpoints.
📘
Note !
The hosted page is created using the Powertranz merchant portal. Please contact our
support team
for details.
Transaction Flow
Step
Description
1.1
The merchant web server displays the finalized shopping cart to the cardholder.
1.2
The cardholder checks out.
1.3
The merchant sends an Auth, Sale, or RiskMgmt request to the PowerTranz server with the 3DS flag enabled, which includes a
hosted  page set and name
.The relevant cardholder and payment details will be collected on the hosted page.
1.4
The PowerTranz server authenticates the request coming from the merchant, generates a SpiToken, and replies to the merchant server with
RedirectData
and an IsoResponseCode of SP4.. If the request does not pass basic validation an error response will be returned.
1.5
The RedirectData can be found within the response received from the Auth/Sale/RiskMgmt endpoint. The response received contains an HTML form accompanied by JavaScript code. This code is then injected into an iFrame  which resides within the cardholder's browser, to initiate the subsequent steps .The iFrame, functioning within the cardholder's browser,  displays the HPP form, interacts with PowerTranz and the appropriate 3DS servers, depending on the specific type of 3DS authentication that is necessary.  Throughout this process, there are two potential scenarios: a fully "Frictionless" flow or the presentation of a challenge window (known as the Challenge flow) to the cardholder. Once the process is successfully completed, the iFrame is redirected to the MerchantResponseUrl, effectively restoring control of the flow to the Merchant application. For a practical example and code implementation, please consult the
Recipe Section
.
1.6
Powertranz responds with the 3DS authentication result to the merchant server via the cardholder browser. Note that this is not a financial transaction and is the result of the 3DS authentication only.If the card does not support 3DS authentication an isoResponseCode of SP1 will be returned .
1.7
Based on the response, the merchant determines if they want to proceed with payment completion. If the merchant chooses to proceed with the transaction, a payment completion is sent using the SpiToken and sending a Payment request. The payment completion needs to be sent within 5 minutes. After 5 minutes, the SpiToken will be unavailable. The authorization request is then sent from the PowerTranz server to the processor and to the issuing bank.
1.8
Powertranz returns the Auth/Sale payment response to the merchant server.
1.9
The merchant server then displays the final results to the cardholder browser. If the merchant originally called a Sale, the financial transaction is now complete, and then, following settlement (not controlled by PowerTranz), the cardholder will be billed, and the merchant account will be credited. If the merchant called an Auth, there will be a hold on funds, but a Capture must be sent when the merchant is ready to finalize the transaction and bill the cardholder.
General SPI Flow
Example
You can use  a tool like Postman to call the endpoint with the body you created.
📘
Note!
Make sure to include the
required headers
.
Here is an example of the body that you might use:
If using postman, the variable "{{$guid}}" generates a unique GUID.
JSON
{
"TransactionIdentifier": "{{$guid}}",//GUID needs to be unique example:40511888-ad35-4bba-8dcb-214f493e185c
"TotalAmount": 1,
"CurrencyCode": "840", //Numeric currency code (ISO 4217). 840 = USD
"ThreeDSecure": true,
"OrderIdentifier": "INT-{{$guid}}-Orc",
"AddressMatch": false,
"ExtendedData": {
"ThreeDSecure": {
"ChallengeWindowSize": 4,
"ChallengeIndicator": "01"
},
"HostedPage": {
"PageSet": "YourPageSet",
"PageName": "YourPageName"
},
"MerchantResponseUrl": "{{MERCHANT_URL}}" //Please use a valid URL. PowerTranz's servers will send
// a response to the merchant response url. It's a callback URL.
}
}
📘
Important!
Pages created in Powertranz Merchant Portal
MUST
contain the ‘PTZ/’ prefix in the
Page Set
request. If this prefix is missing, the transaction will fail, and the Hosted Payment Page will not be loaded correctly.
If the request is successfully validated, it should produce a similar response to this one:
Response
{
"TransactionType": 1,
"Approved": false,
"TransactionIdentifier": "Your GUID from the payload should be reflected here",
"TotalAmount": 1.00,
"CurrencyCode": "840",
"IsoResponseCode": "SP4",
"ResponseMessage": "SPI Preprocessing complete",
"OrderIdentifier": "Your order identifier from the payload should be reflected here",
"RedirectData": "<!DOCTYPE html><html><head></head><body>...</body></html>",
"SpiToken": "SPI TOKEN will be here"
}
The IsoResponseCode SP4, as referenced
here
, lets you know that the SPI Preprocessing was completed. The response generated from the /Auth endpoint will include "RedirectData" and a  "SpiToken" that you will need for subsequent requests.
📘
Note !
It's important to note that the "SpiToken" lives for 5 minutes
Presenting the cardholder with the RedirectData
As step 1.4 (image above) indicated, we must take the RedirectData from the response and present it to the cardholder browser (CHB) inside an iFrame.
We can achieve this by rendering in the cardholder browser the following HTML code.
HTML
<iframe srcdoc="{RedirectData}" frameborder="0" width="100%" height="500"></iframe>
Once the RedirectData has been bound to the Iframe, the process will continue in the context of the Iframe.
The HPP form will appear in the iFrame, and the Card Holder will enter credit card details and billing information.
Once the cardholder enters the required information and confirms payment, the Iframe context will post details to Powertranz.
The cardholder may then be challenged (Challenge flow ) to add further authentication; at this point, a form will appear in the iFrame, and the cardholder will enter additional information.
For instance, let's consider the following challenge generated by the test card. In order to proceed, you will need to input the password "3ds2" (without the quotation marks).
When cardholder completes the challenge, Powertranz processes it and the response will be sent to the "MerchantResponseUrl" posted originally in spi/Auth payload. the response looks like below
JSON
{
"TransactionType": 1,
"Approved": false,
"TransactionIdentifier": "Your TransactionIdentifier from the payload should be reflected here",
"TotalAmount": 1.00,
"CurrencyCode": "840",
"CardBrand": "Visa",
"IsoResponseCode": "3D0",
"ResponseMessage": "3DS complete",
"RiskManagement": {
"ThreeDSecure": {
"Eci": "05",
"Xid": "dd56a939-08fa-4d18-bd57-64d8094a5606",
"Cavv": "AJkBCQIGiIYplVGQaQaIAAAAAAA=",
"AuthenticationStatus": "Y",
"ProtocolVersion": "2.2.0",
"FingerprintIndicator": "U",
"DsTransId": "838c2d2b-4def-415a-9046-de899b25bb4f",
"ResponseCode": "3D0",
"CardholderInfo": "Additional authentication is needed for this transaction,
'please contact(Issuer Name) at xxx - xxx - xxx'."
//this message needs to be displayed to the cardholder if received
}
},
"PanToken": "1glhritqittv5cslkx5awmljha8cjrntjjnawagki4czpg9qap",
"OrderIdentifier": "Your order identifier from the payload should be reflected here",
"SpiToken": "SPI TOKEN will be here"
}
📘
Note !
If no additional cardholder input is required (Frictionless flow), the iFrame context will post the Authentication result directly to the Merchant Response URL.
At this stage, we are done with the cardholder browser and are currently located at point 1.6 from the integration flow.
We must now remove the iFrame as its lifespan is intended to be very short-lived and transparent to the cardholder browser.
Please note, iFrames, for security reasons, block multiple things, such as session cookies, etc... So it is essential to include a redirect to exit the iFrame.
For example, the following code would exit out of the "MerchantResponseUrl" in the iFrame to your final result page.
MerchantResponseUrl.html
<script>
window.onload = redirectParent;
function redirectParent() {
window.parent.location = './AuthenticationResult'; //Adjust the page location to your needs
}
</script>
What's next?
If we take a look at the response , it contains an IsoResponseCode of "3D0" ( 3DS authentication completed) , an  AuthenticationStatus of "Y" (Authenticated)  an ECI value of value "05"and a Cavv value . We can interpret this response as successful 3DS authentication .Check the Response and Status Code section for other successful authentication values.
To complete the payment portion of the transaction, merchants should call "/payment" and pass the SpiToken in an HTTP Post request. PowerTranz will send the transaction to the relevant payment network and reply to the merchant.
📘
The payment completion request does not require PowerTranz-PowerTranzId and PowerTranz-PowerTranzPassword values in the header
📘
The payment completion request will be declined by default if the 3DS authentication is unsuccessful. Consequently, there is no need to initiate the payment completion if the  3DS authentication is unsuccessful.
For this request, the payload is just the SPI Token surrounded by quotes.
JSON
"SPI_TOKEN"
If successful, the response will look like this:
JSON
{
"TransactionType": 1,
"Approved": true,
"AuthorizationCode": "123456",
"TransactionIdentifier": "Your TransactionIdentifier from the payload should be reflected here",
"TotalAmount": 1.00,
"CurrencyCode": "840",
"RRN": "307522590956",
"CardBrand": "Visa",
"IsoResponseCode": "00",
"ResponseMessage": "Transaction is approved",
"PanToken": "1glhritqittv5cslkx5awmljha8cjrntjjnawagki4czpg9qap",
"OrderIdentifier": "Your order identifier from the payload should be reflected here"
}
Above response has approved flag  as true and the IsoResponseCode  is "00"  . We can interpret this response as an approved authorization.
💬 We're here to help!
If you get stuck,
shoot us an email
.

### Code Examples

```
{
    "TransactionIdentifier": "{{$guid}}",//GUID needs to be unique example:40511888-ad35-4bba-8dcb-214f493e185c
    "TotalAmount": 1,
    "CurrencyCode": "840", //Numeric currency code (ISO 4217). 840 = USD 
    "ThreeDSecure": true,
    "OrderIdentifier": "INT-{{$guid}}-Orc",
    "AddressMatch": false,
    "ExtendedData": {
        "ThreeDSecure": {
            "ChallengeWindowSize": 4,
            "ChallengeIndicator": "01"
        },
      "HostedPage": {
            "PageSet": "YourPageSet",
            "PageName": "YourPageName"
        },
        "MerchantResponseUrl": "{{MERCHANT_URL}}" //Please use a valid URL. PowerTranz's servers will send 
          // a response to the merchant response url. It's a callback URL.
    }
}
```

```
{
    "TransactionIdentifier": "{{$guid}}",//GUID needs to be unique example:40511888-ad35-4bba-8dcb-214f493e185c
    "TotalAmount": 1,
    "CurrencyCode": "840", //Numeric currency code (ISO 4217). 840 = USD 
    "ThreeDSecure": true,
    "OrderIdentifier": "INT-{{$guid}}-Orc",
    "AddressMatch": false,
    "ExtendedData": {
        "ThreeDSecure": {
            "ChallengeWindowSize": 4,
            "ChallengeIndicator": "01"
        },
      "HostedPage": {
            "PageSet": "YourPageSet",
            "PageName": "YourPageName"
        },
        "MerchantResponseUrl": "{{MERCHANT_URL}}" //Please use a valid URL. PowerTranz's servers will send 
          // a response to the merchant response url. It's a callback URL.
    }
}
```

```
{
    "TransactionType": 1,
    "Approved": false,
    "TransactionIdentifier": "Your GUID from the payload should be reflected here",
    "TotalAmount": 1.00,
    "CurrencyCode": "840",
    "IsoResponseCode": "SP4",
    "ResponseMessage": "SPI Preprocessing complete",
    "OrderIdentifier": "Your order identifier from the payload should be reflected here",
    "RedirectData": "<!DOCTYPE html><html><head></head><body>...</body></html>",
    "SpiToken": "SPI TOKEN will be here"
}
```

```
{
    "TransactionType": 1,
    "Approved": false,
    "TransactionIdentifier": "Your GUID from the payload should be reflected here",
    "TotalAmount": 1.00,
    "CurrencyCode": "840",
    "IsoResponseCode": "SP4",
    "ResponseMessage": "SPI Preprocessing complete",
    "OrderIdentifier": "Your order identifier from the payload should be reflected here",
    "RedirectData": "<!DOCTYPE html><html><head></head><body>...</body></html>",
    "SpiToken": "SPI TOKEN will be here"
}
```

```
<iframe srcdoc="{RedirectData}" frameborder="0" width="100%" height="500"></iframe>
```

```
<iframe srcdoc="{RedirectData}" frameborder="0" width="100%" height="500"></iframe>
```

```
{
    "TransactionType": 1,
    "Approved": false,
    "TransactionIdentifier": "Your TransactionIdentifier from the payload should be reflected here",
    "TotalAmount": 1.00,
    "CurrencyCode": "840",
    "CardBrand": "Visa",
    "IsoResponseCode": "3D0",
    "ResponseMessage": "3DS complete",
    "RiskManagement": {
        "ThreeDSecure": {
            "Eci": "05",
            "Xid": "dd56a939-08fa-4d18-bd57-64d8094a5606",
            "Cavv": "AJkBCQIGiIYplVGQaQaIAAAAAAA=",
            "AuthenticationStatus": "Y",
            "ProtocolVersion": "2.2.0",
            "FingerprintIndicator": "U",
            "DsTransId": "838c2d2b-4def-415a-9046-de899b25bb4f",
            "ResponseCode": "3D0",
            "CardholderInfo": "Additional authentication is needed for this transaction, 
             'please contact(Issuer Name) at xxx - xxx - xxx'." 
              //this message needs to be displayed to the cardholder if received
        }
    },
    "PanToken": "1glhritqittv5cslkx5awmljha8cjrntjjnawagki4czpg9qap",
    "OrderIdentifier": "Your order identifier from the payload should be reflected here",
    "SpiToken": "SPI TOKEN will be here"
}
```

```
{
    "TransactionType": 1,
    "Approved": false,
    "TransactionIdentifier": "Your TransactionIdentifier from the payload should be reflected here",
    "TotalAmount": 1.00,
    "CurrencyCode": "840",
    "CardBrand": "Visa",
    "IsoResponseCode": "3D0",
    "ResponseMessage": "3DS complete",
    "RiskManagement": {
        "ThreeDSecure": {
            "Eci": "05",
            "Xid": "dd56a939-08fa-4d18-bd57-64d8094a5606",
            "Cavv": "AJkBCQIGiIYplVGQaQaIAAAAAAA=",
            "AuthenticationStatus": "Y",
            "ProtocolVersion": "2.2.0",
            "FingerprintIndicator": "U",
            "DsTransId": "838c2d2b-4def-415a-9046-de899b25bb4f",
            "ResponseCode": "3D0",
            "CardholderInfo": "Additional authentication is needed for this transaction, 
             'please contact(Issuer Name) at xxx - xxx - xxx'." 
              //this message needs to be displayed to the cardholder if received
        }
    },
    "PanToken": "1glhritqittv5cslkx5awmljha8cjrntjjnawagki4czpg9qap",
    "OrderIdentifier": "Your order identifier from the payload should be reflected here",
    "SpiToken": "SPI TOKEN will be here"
}
```

```
<script>
window.onload = redirectParent;
function redirectParent() {
window.parent.location = './AuthenticationResult'; //Adjust the page location to your needs
}
</script>
```

```
<script>
window.onload = redirectParent;
function redirectParent() {
window.parent.location = './AuthenticationResult'; //Adjust the page location to your needs
}
</script>
```

```
"SPI_TOKEN"
```

```
"SPI_TOKEN"
```

```
{
    "TransactionType": 1,
    "Approved": true,
    "AuthorizationCode": "123456",
    "TransactionIdentifier": "Your TransactionIdentifier from the payload should be reflected here",
    "TotalAmount": 1.00,
    "CurrencyCode": "840",
    "RRN": "307522590956",
    "CardBrand": "Visa",
    "IsoResponseCode": "00",
    "ResponseMessage": "Transaction is approved",
    "PanToken": "1glhritqittv5cslkx5awmljha8cjrntjjnawagki4czpg9qap",
    "OrderIdentifier": "Your order identifier from the payload should be reflected here"
}
```

```
{
    "TransactionType": 1,
    "Approved": true,
    "AuthorizationCode": "123456",
    "TransactionIdentifier": "Your TransactionIdentifier from the payload should be reflected here",
    "TotalAmount": 1.00,
    "CurrencyCode": "840",
    "RRN": "307522590956",
    "CardBrand": "Visa",
    "IsoResponseCode": "00",
    "ResponseMessage": "Transaction is approved",
    "PanToken": "1glhritqittv5cslkx5awmljha8cjrntjjnawagki4czpg9qap",
    "OrderIdentifier": "Your order identifier from the payload should be reflected here"
}
```

### Tables

| Endpoint | Description | Type | Method | URL |
| --- | --- | --- | --- | --- |
| Alive | Gateway status | Non-financial | GET | <API Root>/api/alive |
| Auth | Performs an authorization securing funds for later capture. | Financial | POST | <API Root>/api/spi/auth |
| Sale | Performs an authorization with capture. | Financial | POST | <API Root>/api/spi/sale |
| RiskMgmt | Non-financial transaction. Used for 3DS authentication only or to tokenize a card. | Non-financial | POST | <API Root>/api/spi/riskmgmt |
| Payment | Payment Completion for
3DS pre-authenticated
sale or authorization
transactions. | Financial | POST | <API Root>/api/spi/payment |
| Capture | Captures a previously authorized transaction. | Financial | POST | <API Root>/api/capture |
| Refund | Refunds a previously authorized transaction | Financial | POST | <API Root>/api/refund |
| Void | Void an authorization. | Financial | POST | <API Root>/api/void |

| Step | Description |
| --- | --- |
| 1.1 | The merchant web server displays the finalized shopping cart to the cardholder. |
| 1.2 | The cardholder checks out. |
| 1.3 | The merchant sends an Auth, Sale, or RiskMgmt request to the PowerTranz server with the 3DS flag enabled, which includes ahosted  page set and name.The relevant cardholder and payment details will be collected on the hosted page. |
| 1.4 | The PowerTranz server authenticates the request coming from the merchant, generates a SpiToken, and replies to the merchant server withRedirectDataand an IsoResponseCode of SP4.. If the request does not pass basic validation an error response will be returned. |
| 1.5 | The RedirectData can be found within the response received from the Auth/Sale/RiskMgmt endpoint. The response received contains an HTML form accompanied by JavaScript code. This code is then injected into an iFrame  which resides within the cardholder's browser, to initiate the subsequent steps .The iFrame, functioning within the cardholder's browser,  displays the HPP form, interacts with PowerTranz and the appropriate 3DS servers, depending on the specific type of 3DS authentication that is necessary.  Throughout this process, there are two potential scenarios: a fully "Frictionless" flow or the presentation of a challenge window (known as the Challenge flow) to the cardholder. Once the process is successfully completed, the iFrame is redirected to the MerchantResponseUrl, effectively restoring control of the flow to the Merchant application. For a practical example and code implementation, please consult theRecipe Section. |
| 1.6 | Powertranz responds with the 3DS authentication result to the merchant server via the cardholder browser. Note that this is not a financial transaction and is the result of the 3DS authentication only.If the card does not support 3DS authentication an isoResponseCode of SP1 will be returned . |
| 1.7 | Based on the response, the merchant determines if they want to proceed with payment completion. If the merchant chooses to proceed with the transaction, a payment completion is sent using the SpiToken and sending a Payment request. The payment completion needs to be sent within 5 minutes. After 5 minutes, the SpiToken will be unavailable. The authorization request is then sent from the PowerTranz server to the processor and to the issuing bank. |
| 1.8 | Powertranz returns the Auth/Sale payment response to the merchant server. |
| 1.9 | The merchant server then displays the final results to the cardholder browser. If the merchant originally called a Sale, the financial transaction is now complete, and then, following settlement (not controlled by PowerTranz), the cardholder will be billed, and the merchant account will be credited. If the merchant called an Auth, there will be a hold on funds, but a Capture must be sent when the merchant is ready to finalize the transaction and bill the cardholder. |


---

## SPI calls

**URL:** https://developer.powertranz.com/docs/spi-calls  
**Path:** `/docs/spi-calls`

If you opt for the SPI integration method during your account setup, please check below tables that outline expected response codes for successful API calls.
SPI 3DS
Step
Expected/Recommended Result
Note
1- Call /api/spi/Auth,Sale or RiskMgmt
IsoResponseCode=SP4
If you receive a different IsoResponseCode check the Response and Status Codes section for details.
2- Interpret response received on MerchantResponseURL
IsoResponseCode = 3D0 or 3D1
If IsoResponseCode=3D1 , 3DS2 is not supported for this card. Transaction with this card is considered
as non secure.
If you received a different IsoResponseCode check the Response and Status Codes section for details.
3- Analyze 3DS authentication Response
RiskManagement.ThreeDSecure.AuthenticationStatus RiskManagement.ThreeDSecure.Cavv
RiskManagement.ThreeDSecure.ECI RiskManagement.ThreeDSecure.ResponseCode
Interpret the values returned and decide if you want to proceed with payment completion
4- Call /api/spi/Payment
IsoResponseCode=00 , Approved=true
If you receive Approved false and a different IsoResponseCode check the Response and Status Codes
section for details.
SPI 3DS Fraud Check
Step
Expected/Recommended Result
Note
1- Call  /api/spi/Auth,Sale or RiskMgmt
IsoResponseCode=SP4
If you receive a different IsoResponseCode check the Response and Status Codes section for details
2- Interpret response received  on MerchantResponseURL
IsoResponseCode = 3D0 or 3D1
RiskManagement.FraudCheck.ResponseCode = FC0
RiskManagement.FraudCheck.FcResponseCode <> D
If IsoResponseCode=3D1, 3DS2 is not supported for this card. Transaction with this card is considered non-secure If you received a different IsoresponseCode check the Response and Status Codes section for details .
If FCResponseCode=D the 3DS process will not complete  and payment Completion will not be allowed .If Kount process times/errors out, the 3DS authentication will be processed.
3- Analyze 3DS Authentication Response and Fraud Check Results
RiskManagement.ThreeDSecure.AuthenticationStatus
RiskManagement.ThreeDSecure.Cavv
RiskManagement.ThreeDSecure.ECI
RiskManagement.ThreeDSecure.ResponseCode
RiskManagement.FraudCheck.ResponseCode
RiskManagement.FraudCheck.FcResponseCode
RiskManagement.FraudCheck.FcScore
Interpret the values returned and decide if you want to proceed with payment completion
4- Call /api/spi/Payment
IsoResponseCode=00 , Approved=true
If you receive Approved false and a different IsoResponseCode check the Response and Status Codes section for details.
SPI 3DS HPP
Step
Expected/Recommended Result
Note
IsoResponseCode=SP4
IsoResponseCode=SP4
If you receive a different IsoResponseCode check the Response and Status Codes section for details
2- Interpret response received  on MerchantResponseURL
IsoResponseCode=3D0 or 3D1
If IsoResponseCode=3D1 , 3DS2 is not supported for this card. Transaction with this card is considered as non secure.
If you received a  different IsoResponseCode check the Response and Status Codes section for details.
3-  Analyze 3DS authentication Response
RiskManagement.ThreeDSecure.AuthenticationStatus RiskManagement.ThreeDSecure.Cavv RiskManagement.ThreeDSecure.ECI RiskManagement.ThreeDSecure.ResponseCode
Interpret the values returned and decide if you want to proceed with payment completion
4- Call /api/spi/Payment
IsoResponseCode=00 , Approved=true
If you receive Approved false and a different IsoResponseCode check the Response and Status Codes section for details.
SPI 3DS Fraud Check HPP
Step
Expected/Recommended Result
Note
1- Call  /api/spi/Auth,Sale or RiskMgmt
IsoResponseCode=SP4
If you receive a different IsoResponseCode check the Response and Status Codes section for details
2- Interpret response received  on MerchantResponseURL
IsoResponseCode = 3D0 or 3D1
RiskManagement.FraudCheck.ResponseCode = FC0
RiskManagement.FraudCheck.FcResponseCode <> D
If IsoResponseCode=3D1, 3DS2 is not supported for this card. Transaction with this card is considered non-secure If you received a different IsoresponseCode check the Response and Status Codes section for details .
If FCResponseCode=D the 3DS process will not complete  and payment Completion will not be allowed. If Kount process times/errors out, the 3DS authentication will be processed.
3- Analyze 3DS Authentication Response and Fraud Check Results
RiskManagement.ThreeDSecure.AuthenticationStatus
RiskManagement.ThreeDSecure.Cavv
RiskManagement.ThreeDSecure.ECI
RiskManagement.ThreeDSecure.ResponseCode
RiskManagement.FraudCheck.ResponseCode
RiskManagement.FraudCheck.FcResponseCode
RiskManagement.FraudCheck.FcScore
Interpret the values returned and decide if you want to proceed with payment completion
4- Call /api/spi/Payment
IsoResponseCode=00 , Approved=true
If you receive Approved false and a different IsoResponseCode check the Response and Status Codes section for details.
SPI HPP
Step
Expected/Recommended Result
Note
1- Call /api/spi/Auth,Sale or RiskMgmt
IsoResponseCode=SP4
If you receive a different IsoResponseCode check the Response and Status Codes section for details
2- Interpret response received  on MerchantResponseURL
IsoResponseCode = HP0
3- Call  /api/spi/Payment
IsoResponseCode=00 , Approved=true
If you receive Approved false and a different IsoResponseCode check the Response and Status Codes section for details.
SPI Fraud Check
Step
Expected/Recommended Result
Note
1- Call to /api/spi/Auth,Sale or RiskMgmt
IsoResponseCode=SP4
If you receive a different IsoResponseCode check the Response and Status Codes section for details
2- Interpret response received  on MerchantResponseURL
IsoResponseCode = 3D0 or 3D1
RiskManagement.FraudCheck.ResponseCode = FC0
RiskManagement.FraudCheck.FcResponseCode <> D
If IsoResponseCode=3D1, 3DS2 is not supported for this card. Transaction with this card is considered non-secure. If you received a different IsoresponseCode check the Response and Status Codes section for details.
If FCResponseCode=D the 3DS process will not complete and payment Completion will not be allowed.
If Kount process times/errors out, the 3DS authentication will be processed.
3-  Analyze 3DS Authentication Response and Fraud Check Results
RiskManagement.ThreeDSecure.AuthenticationStatus
RiskManagement.ThreeDSecure.Cavv
RiskManagement.ThreeDSecure.ECI
RiskManagement.ThreeDSecure.ResponseCode
RiskManagement.FraudCheck.ResponseCode
RiskManagement.FraudCheck.FcResponseCode
RiskManagement.FraudCheck.FcScore
Interpret the values returned and decide if you want to proceed with payment completion
4- Call to /api/spi/Payment
IsoResponseCode=00 , Approved=true
If you receive Approved false and a different IsoResponseCode check the Response and Status Codes section for details.
SPI Call Center Fraud Check
Step
Expected/Recommended Result
Note
1- Call  /api/spi/Auth,Sale or RiskMgmt
IsoResponseCode=FC0
If you receive a different IsoResponseCode check the Response and Status Codes section for details
2- Interpret response received  on MerchantResponseURL
RiskManagement.FraudCheck.ResponseCode = FC0
RiskManagement.FraudCheck.FcResponseCode <> D
If FCResponseCode=D the payment Completion will not be allowed .
3- Asses transaction risk from Fraud Check Results (FcResponseCode, FcScore and FcDetails)
3- Call  /api/spi/Payment
IsoResponseCode=00 , Approved=true
If you receive Approved false and a different IsoResponseCode check the Response and Status Codes section for details.
Subsequent Financial Transaction Management Calls
Step
Expected/Recommended Result
Note
3- Call  /api/Capture or /api/Refund or /api/Void
IsoResponseCode=00 , Approved=true
If you receive Approved false and a different IsoResponseCode check the Response and Status Codes section for details.

### Tables

| Step | Expected/Recommended Result | Note |
| --- | --- | --- |
| 1- Call /api/spi/Auth,Sale or RiskMgmt | IsoResponseCode=SP4 | If you receive a different IsoResponseCode check the Response and Status Codes section for details. |
| 2- Interpret response received on MerchantResponseURL | IsoResponseCode = 3D0 or 3D1 | If IsoResponseCode=3D1 , 3DS2 is not supported for this card. Transaction with this card is considered
as non secure.
If you received a different IsoResponseCode check the Response and Status Codes section for details. |
| 3- Analyze 3DS authentication Response | RiskManagement.ThreeDSecure.AuthenticationStatus RiskManagement.ThreeDSecure.Cavv
RiskManagement.ThreeDSecure.ECI RiskManagement.ThreeDSecure.ResponseCode | Interpret the values returned and decide if you want to proceed with payment completion |
| 4- Call /api/spi/Payment | IsoResponseCode=00 , Approved=true | If you receive Approved false and a different IsoResponseCode check the Response and Status Codes
section for details. |

| Step | Expected/Recommended Result | Note |
| --- | --- | --- |
| 1- Call  /api/spi/Auth,Sale or RiskMgmt | IsoResponseCode=SP4 | If you receive a different IsoResponseCode check the Response and Status Codes section for details |
| 2- Interpret response received  on MerchantResponseURL | IsoResponseCode = 3D0 or 3D1RiskManagement.FraudCheck.ResponseCode = FC0RiskManagement.FraudCheck.FcResponseCode <> D | If IsoResponseCode=3D1, 3DS2 is not supported for this card. Transaction with this card is considered non-secure If you received a different IsoresponseCode check the Response and Status Codes section for details .If FCResponseCode=D the 3DS process will not complete  and payment Completion will not be allowed .If Kount process times/errors out, the 3DS authentication will be processed. |
| 3- Analyze 3DS Authentication Response and Fraud Check Results | RiskManagement.ThreeDSecure.AuthenticationStatusRiskManagement.ThreeDSecure.CavvRiskManagement.ThreeDSecure.ECIRiskManagement.ThreeDSecure.ResponseCodeRiskManagement.FraudCheck.ResponseCodeRiskManagement.FraudCheck.FcResponseCodeRiskManagement.FraudCheck.FcScore | Interpret the values returned and decide if you want to proceed with payment completion |
| 4- Call /api/spi/Payment | IsoResponseCode=00 , Approved=true | If you receive Approved false and a different IsoResponseCode check the Response and Status Codes section for details. |

| Step | Expected/Recommended Result | Note |
| --- | --- | --- |
| IsoResponseCode=SP4 | IsoResponseCode=SP4 | If you receive a different IsoResponseCode check the Response and Status Codes section for details |
| 2- Interpret response received  on MerchantResponseURL | IsoResponseCode=3D0 or 3D1 | If IsoResponseCode=3D1 , 3DS2 is not supported for this card. Transaction with this card is considered as non secure.
If you received a  different IsoResponseCode check the Response and Status Codes section for details. |
| 3-  Analyze 3DS authentication Response | RiskManagement.ThreeDSecure.AuthenticationStatus RiskManagement.ThreeDSecure.Cavv RiskManagement.ThreeDSecure.ECI RiskManagement.ThreeDSecure.ResponseCode | Interpret the values returned and decide if you want to proceed with payment completion |
| 4- Call /api/spi/Payment | IsoResponseCode=00 , Approved=true | If you receive Approved false and a different IsoResponseCode check the Response and Status Codes section for details. |

| Step | Expected/Recommended Result | Note |
| --- | --- | --- |
| 1- Call  /api/spi/Auth,Sale or RiskMgmt | IsoResponseCode=SP4 | If you receive a different IsoResponseCode check the Response and Status Codes section for details |
| 2- Interpret response received  on MerchantResponseURL | IsoResponseCode = 3D0 or 3D1RiskManagement.FraudCheck.ResponseCode = FC0RiskManagement.FraudCheck.FcResponseCode <> D | If IsoResponseCode=3D1, 3DS2 is not supported for this card. Transaction with this card is considered non-secure If you received a different IsoresponseCode check the Response and Status Codes section for details .If FCResponseCode=D the 3DS process will not complete  and payment Completion will not be allowed. If Kount process times/errors out, the 3DS authentication will be processed. |
| 3- Analyze 3DS Authentication Response and Fraud Check Results | RiskManagement.ThreeDSecure.AuthenticationStatusRiskManagement.ThreeDSecure.CavvRiskManagement.ThreeDSecure.ECIRiskManagement.ThreeDSecure.ResponseCodeRiskManagement.FraudCheck.ResponseCodeRiskManagement.FraudCheck.FcResponseCodeRiskManagement.FraudCheck.FcScore | Interpret the values returned and decide if you want to proceed with payment completion |
| 4- Call /api/spi/Payment | IsoResponseCode=00 , Approved=true | If you receive Approved false and a different IsoResponseCode check the Response and Status Codes section for details. |

| Step | Expected/Recommended Result | Note |
| --- | --- | --- |
| 1- Call /api/spi/Auth,Sale or RiskMgmt | IsoResponseCode=SP4 | If you receive a different IsoResponseCode check the Response and Status Codes section for details |
| 2- Interpret response received  on MerchantResponseURL | IsoResponseCode = HP0 |  |
| 3- Call  /api/spi/Payment | IsoResponseCode=00 , Approved=true | If you receive Approved false and a different IsoResponseCode check the Response and Status Codes section for details. |

| Step | Expected/Recommended Result | Note |
| --- | --- | --- |
| 1- Call to /api/spi/Auth,Sale or RiskMgmt | IsoResponseCode=SP4 | If you receive a different IsoResponseCode check the Response and Status Codes section for details |
| 2- Interpret response received  on MerchantResponseURL | IsoResponseCode = 3D0 or 3D1RiskManagement.FraudCheck.ResponseCode = FC0RiskManagement.FraudCheck.FcResponseCode <> D | If IsoResponseCode=3D1, 3DS2 is not supported for this card. Transaction with this card is considered non-secure. If you received a different IsoresponseCode check the Response and Status Codes section for details.If FCResponseCode=D the 3DS process will not complete and payment Completion will not be allowed.If Kount process times/errors out, the 3DS authentication will be processed. |
| 3-  Analyze 3DS Authentication Response and Fraud Check Results | RiskManagement.ThreeDSecure.AuthenticationStatusRiskManagement.ThreeDSecure.CavvRiskManagement.ThreeDSecure.ECIRiskManagement.ThreeDSecure.ResponseCodeRiskManagement.FraudCheck.ResponseCodeRiskManagement.FraudCheck.FcResponseCodeRiskManagement.FraudCheck.FcScore | Interpret the values returned and decide if you want to proceed with payment completion |
| 4- Call to /api/spi/Payment | IsoResponseCode=00 , Approved=true | If you receive Approved false and a different IsoResponseCode check the Response and Status Codes section for details. |

| Step | Expected/Recommended Result | Note |
| --- | --- | --- |
| 1- Call  /api/spi/Auth,Sale or RiskMgmt | IsoResponseCode=FC0 | If you receive a different IsoResponseCode check the Response and Status Codes section for details |
| 2- Interpret response received  on MerchantResponseURL | RiskManagement.FraudCheck.ResponseCode = FC0RiskManagement.FraudCheck.FcResponseCode <> D | If FCResponseCode=D the payment Completion will not be allowed . |
| 3- Asses transaction risk from Fraud Check Results (FcResponseCode, FcScore and FcDetails) |  |  |
| 3- Call  /api/spi/Payment | IsoResponseCode=00 , Approved=true | If you receive Approved false and a different IsoResponseCode check the Response and Status Codes section for details. |

| Step | Expected/Recommended Result | Note |
| --- | --- | --- |
| 3- Call  /api/Capture or /api/Refund or /api/Void | IsoResponseCode=00 , Approved=true | If you receive Approved false and a different IsoResponseCode check the Response and Status Codes section for details. |


---

## SPI-Fraud Check

**URL:** https://developer.powertranz.com/docs/spi-fraud-check-1  
**Path:** `/docs/spi-fraud-check-1`

Introduction
This document is intended as a resource for developers to integrate Powertranz into a merchant's website . Tailored to technical audiences, this integration guide explains details about the simplified integration method optimized for Fraud Check support as a security layer.
E-Commerce with Fraud Check support
The Powertranz gateway can send financial requests (authorization, sale, refund, or void) to the payment networks for cardholder authorization with Fraud check support .Fraud Check service, gives Merchants the ability to assess potential risks before advancing with authorization.
A Fraud check request can be a standalone request initiated to the spi/RiskMgmt endpoint or combined with financial transaction (initiated to the spi/auth or spi/sale endpoint).
Upon receiving the SPI request, Powertranz will validate it, and orchestrate steps required to complete the FraudCheck.
After this step, the Powertranz server will notify the merchant about the result and merchant will then decide whether or not to proceed with the financial request.
Available endpoints
Endpoint
Description
Type
Method
URL
Alive
Gateway status
Non-financial
GET
<API Root>/api/alive
Auth
Performs an authorization securing funds for later capture.
Financial
POST
<API Root>/api/spi/auth
Sale
Performs an authorization with capture.
Financial
POST
<API Root>/api/spi/sale
RiskMgmt
Non-financial transaction. Used for 3DS authentication,  to tokenize a card or Fraud Check.
Non-financial
POST
<API Root>/api/spi/riskmgmt
Payment
Payment Completion.
Financial
POST
<API Root>/api/spi/payment
Capture
Captures a previously authorized transaction.
Financial
POST
<API Root>/api/capture
Refund
Refunds a previously authorized transaction
Financial
POST
<API Root>/api/refund
Void
Void an authorization.
Financial
POST
<API Root>/api/void
In general, within the simplified  implementation, the merchant will make two calls to endpoints in the Powertranz API.
The first request (Auth, Sale, or RiskMgmt) will initiate the process and return an authorization SpiToken for subsequent requests.
If the first request is successful, subsequent requests can  be made to the "Payment", "Capture", "Void" and "Refund" endpoints to either cancel or complete the transaction as required.
An ecommerce request with Fraud Check support is initiated by the merchant using "Auth/Sale/RiskMgmt" REST endpoints with
FraudCkeck
flag enabled.
The "/Auth" or "/Sale" financial request endpoint is called when the merchant
intends
to perform an online financial request after fraud check. If the Payment completion is successful, an Auth requires a follow-up capture to be sent to complete the transaction. A sale will authorize and flag the transaction to be captured without an additional call.
"/RiskMgmt" non-financial request endpoint is called only when the merchant
intends
to perform fraud check before proceeding with any other request using other endpoints.
Transaction Flow
Step
Description
1.1
The merchant web server displays the finalized shopping cart to the cardholder.
1.2
The cardholder checks out.
1.3
The merchant sends an Auth, Sale, or RiskMgmt request to the Powertranz server with  FraudCheck flag enabled.
1.4
The Powertranz server, authenticates and validates the request coming from the merchant, generates a SpiToken, and replies to the merchant server with
RedirectData
and an IsoResponseCode of SP4. If the request does not pass basic validation an error response will be returned.
1.5
The RedirectData can be found within the response received from the Auth/Sale/RiskMgmt endpoint. The response received contains an HTML form accompanied by JavaScript code. This code is then injected into an iFrame  which resides within the cardholder's browser, to initiate the subsequent steps .The iFrame, functioning within the cardholder's browser ,facilitates fraud check and interacts with the Powertranz server.
1.6
Powertranz responds with  FraudCheck results to the merchant server via the cardholder browser. Note that this is not a financial transaction and is the result of Fraud Check only.
1.7
Based on the response and risk level, the merchant determines if they want to proceed with next steps.
1.8
Powertranz returns the Auth/Sale payment response to the merchant server.
1.9
The merchant server then displays the final results to the cardholder browser. If the merchant originally called a Sale, the financial transaction is now complete, and then, following settlement (not controlled by PowerTranz), the cardholder will be billed, and the merchant account will be credited. If the merchant called an Auth, there will be a hold on funds, but a Capture must be sent when the merchant is ready to finalize the transaction and bill the cardholder.
General SPI Flow
Example
You can use a tool like Postman to call the endpoint with the body you created.
📘
Requirements
Make sure to include the
required headers
.
Here is an example of the body that you might use:
If using postman, the variable "{{$guid}}" generates a unique GUID.
JSON
{
"TransactionIdentifier": "{{$guid}}",//GUID needs to be unique example: 40511888-ad35-4bba-8dcb-214f493e185c
"TotalAmount": 1,
"CurrencyCode": "840", //Numeric currency code (ISO 4217). 840 = USD
"fraudCheck":true,
"Source": {
"CardPan": "4012000000020006", //Test card
"CardCvv": "323",
"CardExpiration": "2310",
"CardholderName": "John Doe"
},
"OrderIdentifier": "INT-{{$guid}}-Orc",
"AddressMatch": false,
"ExtendedData": {
"MerchantResponseUrl": "{{MERCHANT_URL}}" //Please use a valid URL. PowerTranz's servers will send
//a response to the merchant response url. It's a callback URL.
}
}
If the request is successful ( Not a
Call Center
request) , you should receive a similar response to below:
Response
{
"TransactionType": 1,
"Approved": false,
"TransactionIdentifier": "Your GUID from the payload should be reflected here",
"TotalAmount": 1.00,
"CurrencyCode": "840",
"IsoResponseCode": "SP4",
"ResponseMessage": "SPI Preprocessing complete",
"OrderIdentifier": "Your order identifier from the payload should be reflected here",
"RedirectData": "<!DOCTYPE html><html><head></head><body>...</body></html>",
"SpiToken": "SPI TOKEN will be here"
}
The IsoResponseCode SP4, as referenced
here
, lets us know that the SPI Preprocessing was completed. The response generated from the /Auth endpoint will include "RedirectData" and a  "SpiToken" that you will need for subsequent requests.
📘
Note !
It's important to note that the "SpiToken" lives for 5 minutes
As step 1.4 (image above) indicated, we must take the RedirectData from the response and present it to the cardholder browser (CHB) inside an iFrame.
We can achieve this by rendering in the cardholder browser the following HTML code.
HTML
<iframe srcdoc="{RedirectData}" frameborder="0" width="100%" height="500"></iframe>
Once the RedirectData has been bound to the Iframe, the process will continue in the context of the Iframe.
FraudCheck request is submitted form card holder browser (iFrame) to Fraud Service and response is redirects to Powertranz.
Powertranz continues processing and  sends response to the "MerchantResponseUrl" posted originally in spi/Auth payload. The response received looks like below:
JSON
{
"TransactionType": 1,
"Approved": false,
"TransactionIdentifier": "Your Transaction ID",
"TotalAmount": 1.00,
"CurrencyCode": "840",
"CardBrand": "Visa",
"FraudCheck": {
"FcProvider": "Kount",
"ResponseCode": "FC0",
"FcResponseCode": "A",
"FcScore": "32",
"FcDetails": {
"ErrorCode": "0",
"Version": "0695",
"Mode": "Q",
"TransactionId": "K8Y00CCN4WVM",
"MerchantId": "440004",
"SessionId": "caa50ab3905a4e46b01778b39052afde",
"OrderNumber": "Your order identifier from the payload should be reflected here",
"Auto": "A",
"Score": "32",
"Geox": "US",
"Brand": "VISA",
"Velo": "0",
"Vmax": "0",
"Network": "A",
"Kaptcha": "Y",
"Proxy": "N",
"Emails": "1",
"HttpCountry": "US",
"TimeZone": "180",
"Cards": "1",
"PcRemote": "N",
"Devices": "1",
"DeviceLayers": "2D5332442A..23EA1C3E4B.88292C253E.174472D91F",
"MobileForwarder": "N",
"VoiceDevice": "N",
"LocalTime": "2023-08-22 13:18",
"FingerPrint": "9F7454A9D7E14EFAB1C66BEAAB0E278D",
"Flash": "N",
"Language": "EN",
"Country": "BM",
"Cookies": "Y",
"MobileDevice": "N",
"Site": "DEFAULT",
"IPAddress": "192.172.239.242",
"IPAddressLatitude": "32.3201",
"IPAddressLongitude": "-64.7376",
"IPAddressCountry": "BM",
"IPAddressRegion": "Hamilton",
"IPAddressCity": "Hamilton",
"IPAddressOrganization": "Communications Ltd",
"DateDeviceFirstSeen": "2023-08-22",
"UserAgentString": "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/112.0.0.0 Safari/537.36",
"DeviceScreenResolution": "1080x1920",
"OS": "Windows 10"
},
"FcTransId": "K8Y00CCN4WVM"
}
},
"PanToken": "87a2c47ikbw9qqv4pda7syb5rgl1qaxnlec2s1w2ag6rmx021",
"ExternalIdentifier": "your external identifier",
"OrderIdentifier": "Your order identifier from the payload should be reflected here",
"SpiToken": "1b24q6x9u2by90vxsohpz6r93t51esecyyakgslzbc388r1nzl-iseenw5eb"
}
At this stage, we are done with the cardholder browser and are currently located at point 1.6 from the integration flow.
We must now remove the iFrame as its lifespan is intended to be very short-lived and transparent to the cardholder browser.
Please note, iFrames, for security reasons, block multiple things, such as session cookies, etc... So it is essential to include a redirect to exit the iFrame.
For example, the following code would exit out of the "MerchantResponseUrl" in the iFrame to your final result page.
MerchantResponseUrl.html
<script>
window.onload = redirectParent;
function redirectParent() {
window.parent.location = './AuthenticationResult'; //Adjust the page location to your needs
}
</script>
What's next?
If we take a look at the response , it contains  FcResponseCode as "A" (Approved) .We can interpret this response as successful Fraud check .
To complete the payment portion of the transaction, merchants should call "/payment" and pass the SpiToken in an HTTP Post request. Powertranz will send the transaction to the relevant payment network and reply to the merchant.
📘
The payment completion request does not require PowerTranz-PowerTranzId and PowerTranz-PowerTranzPassword values in the header
📘
The payment completion request will be declined by default if the FCResponseCode is D (Declined). Consequently, there is no need to initiate the payment completion if the Fraud Check is unsuccessful.
For this request, the payload is just the SPI Token surrounded by quotes.
JSON
"SPI_TOKEN"
If successful, the response will look like this:
/Payment Response
{
"TransactionType": 1,
"Approved": true,
"AuthorizationCode": "123456",
"TransactionIdentifier": "Your TransactionIdentifier from the payload should be reflected here",
"TotalAmount": 1.00,
"CurrencyCode": "840",
"RRN": "307522590956",
"CardBrand": "Visa",
"IsoResponseCode": "00",
"ResponseMessage": "Transaction is approved",
"PanToken": "1glhritqittv5cslkx5awmljha8cjrntjjnawagki4czpg9qa2",
"OrderIdentifier": "Your order identifier from the payload should be reflected here"
}
Above response has approved flag  as true and the IsoResponseCode  is "00". We can interpret this response as an approved authorization.
💬 We're here to help!
If you get stuck,
shoot us an email
.

### Code Examples

```
{
    "TransactionIdentifier": "{{$guid}}",//GUID needs to be unique example: 40511888-ad35-4bba-8dcb-214f493e185c 
    "TotalAmount": 1,
    "CurrencyCode": "840", //Numeric currency code (ISO 4217). 840 = USD 
  	"fraudCheck":true,
    "Source": {
        "CardPan": "4012000000020006", //Test card
        "CardCvv": "323",
        "CardExpiration": "2310",
        "CardholderName": "John Doe"
    },
    "OrderIdentifier": "INT-{{$guid}}-Orc",
    "AddressMatch": false,
    "ExtendedData": {
       "MerchantResponseUrl": "{{MERCHANT_URL}}" //Please use a valid URL. PowerTranz's servers will send 
         //a response to the merchant response url. It's a callback URL.
    }
}
```

```
{
    "TransactionIdentifier": "{{$guid}}",//GUID needs to be unique example: 40511888-ad35-4bba-8dcb-214f493e185c 
    "TotalAmount": 1,
    "CurrencyCode": "840", //Numeric currency code (ISO 4217). 840 = USD 
  	"fraudCheck":true,
    "Source": {
        "CardPan": "4012000000020006", //Test card
        "CardCvv": "323",
        "CardExpiration": "2310",
        "CardholderName": "John Doe"
    },
    "OrderIdentifier": "INT-{{$guid}}-Orc",
    "AddressMatch": false,
    "ExtendedData": {
       "MerchantResponseUrl": "{{MERCHANT_URL}}" //Please use a valid URL. PowerTranz's servers will send 
         //a response to the merchant response url. It's a callback URL.
    }
}
```

```
{
    "TransactionType": 1,
    "Approved": false,
    "TransactionIdentifier": "Your GUID from the payload should be reflected here",
    "TotalAmount": 1.00,
    "CurrencyCode": "840",
    "IsoResponseCode": "SP4",
    "ResponseMessage": "SPI Preprocessing complete",
    "OrderIdentifier": "Your order identifier from the payload should be reflected here",
    "RedirectData": "<!DOCTYPE html><html><head></head><body>...</body></html>",
    "SpiToken": "SPI TOKEN will be here"
}
```

```
{
    "TransactionType": 1,
    "Approved": false,
    "TransactionIdentifier": "Your GUID from the payload should be reflected here",
    "TotalAmount": 1.00,
    "CurrencyCode": "840",
    "IsoResponseCode": "SP4",
    "ResponseMessage": "SPI Preprocessing complete",
    "OrderIdentifier": "Your order identifier from the payload should be reflected here",
    "RedirectData": "<!DOCTYPE html><html><head></head><body>...</body></html>",
    "SpiToken": "SPI TOKEN will be here"
}
```

```
<iframe srcdoc="{RedirectData}" frameborder="0" width="100%" height="500"></iframe>
```

```
<iframe srcdoc="{RedirectData}" frameborder="0" width="100%" height="500"></iframe>
```

```
{
  "TransactionType": 1,
  "Approved": false,
  "TransactionIdentifier": "Your Transaction ID",
  "TotalAmount": 1.00,
  "CurrencyCode": "840",
  "CardBrand": "Visa",
  "FraudCheck": {
      "FcProvider": "Kount",
      "ResponseCode": "FC0",
      "FcResponseCode": "A",
      "FcScore": "32",
      "FcDetails": {
        "ErrorCode": "0",
        "Version": "0695",
        "Mode": "Q",
        "TransactionId": "K8Y00CCN4WVM",
        "MerchantId": "440004",
        "SessionId": "caa50ab3905a4e46b01778b39052afde",
        "OrderNumber": "Your order identifier from the payload should be reflected here",
        "Auto": "A",
        "Score": "32",
        "Geox": "US",
        "Brand": "VISA",
        "Velo": "0",
        "Vmax": "0",
        "Network": "A",
        "Kaptcha": "Y",
        "Proxy": "N",
        "Emails": "1",
        "HttpCountry": "US",
        "TimeZone": "180",
        "Cards": "1",
        "PcRemote": "N",
        "Devices": "1",
        "DeviceLayers": "2D5332442A..23EA1C3E4B.88292C253E.174472D91F",
        "MobileForwarder": "N",
        "VoiceDevice": "N",
        "LocalTime": "2023-08-22 13:18",
        "FingerPrint": "9F7454A9D7E14EFAB1C66BEAAB0E278D",
        "Flash": "N",
        "Language": "EN",
        "Country": "BM",
        "Cookies": "Y",
        "MobileDevice": "N",
        "Site": "DEFAULT",
        "IPAddress": "192.172.239.242",
        "IPAddressLatitude": "32.3201",
        "IPAddressLongitude": "-64.7376",
        "IPAddressCountry": "BM",
        "IPAddressRegion": "Hamilton",
        "IPAddressCity": "Hamilton",
        "IPAddressOrganization": "Communications Ltd",
        "DateDeviceFirstSeen": "2023-08-22",
        "UserAgentString": "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/112.0.0.0 Safari/537.36",
        "DeviceScreenResolution": "1080x1920",
        "OS": "Windows 10"
      },
      "FcTransId": "K8Y00CCN4WVM"
    }
  },
  "PanToken": "87a2c47ikbw9qqv4pda7syb5rgl1qaxnlec2s1w2ag6rmx021",
  "ExternalIdentifier": "your external identifier",
  "OrderIdentifier": "Your order identifier from the payload should be reflected here",
  "SpiToken": "1b24q6x9u2by90vxsohpz6r93t51esecyyakgslzbc388r1nzl-iseenw5eb"
}
```

```
{
  "TransactionType": 1,
  "Approved": false,
  "TransactionIdentifier": "Your Transaction ID",
  "TotalAmount": 1.00,
  "CurrencyCode": "840",
  "CardBrand": "Visa",
  "FraudCheck": {
      "FcProvider": "Kount",
      "ResponseCode": "FC0",
      "FcResponseCode": "A",
      "FcScore": "32",
      "FcDetails": {
        "ErrorCode": "0",
        "Version": "0695",
        "Mode": "Q",
        "TransactionId": "K8Y00CCN4WVM",
        "MerchantId": "440004",
        "SessionId": "caa50ab3905a4e46b01778b39052afde",
        "OrderNumber": "Your order identifier from the payload should be reflected here",
        "Auto": "A",
        "Score": "32",
        "Geox": "US",
        "Brand": "VISA",
        "Velo": "0",
        "Vmax": "0",
        "Network": "A",
        "Kaptcha": "Y",
        "Proxy": "N",
        "Emails": "1",
        "HttpCountry": "US",
        "TimeZone": "180",
        "Cards": "1",
        "PcRemote": "N",
        "Devices": "1",
        "DeviceLayers": "2D5332442A..23EA1C3E4B.88292C253E.174472D91F",
        "MobileForwarder": "N",
        "VoiceDevice": "N",
        "LocalTime": "2023-08-22 13:18",
        "FingerPrint": "9F7454A9D7E14EFAB1C66BEAAB0E278D",
        "Flash": "N",
        "Language": "EN",
        "Country": "BM",
        "Cookies": "Y",
        "MobileDevice": "N",
        "Site": "DEFAULT",
        "IPAddress": "192.172.239.242",
        "IPAddressLatitude": "32.3201",
        "IPAddressLongitude": "-64.7376",
        "IPAddressCountry": "BM",
        "IPAddressRegion": "Hamilton",
        "IPAddressCity": "Hamilton",
        "IPAddressOrganization": "Communications Ltd",
        "DateDeviceFirstSeen": "2023-08-22",
        "UserAgentString": "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/112.0.0.0 Safari/537.36",
        "DeviceScreenResolution": "1080x1920",
        "OS": "Windows 10"
      },
      "FcTransId": "K8Y00CCN4WVM"
    }
  },
  "PanToken": "87a2c47ikbw9qqv4pda7syb5rgl1qaxnlec2s1w2ag6rmx021",
  "ExternalIdentifier": "your external identifier",
  "OrderIdentifier": "Your order identifier from the payload should be reflected here",
  "SpiToken": "1b24q6x9u2by90vxsohpz6r93t51esecyyakgslzbc388r1nzl-iseenw5eb"
}
```

```
<script>
window.onload = redirectParent;
function redirectParent() {
window.parent.location = './AuthenticationResult'; //Adjust the page location to your needs
}
</script>
```

```
<script>
window.onload = redirectParent;
function redirectParent() {
window.parent.location = './AuthenticationResult'; //Adjust the page location to your needs
}
</script>
```

```
"SPI_TOKEN"
```

```
"SPI_TOKEN"
```

```
{
    "TransactionType": 1,
    "Approved": true,
    "AuthorizationCode": "123456",
    "TransactionIdentifier": "Your TransactionIdentifier from the payload should be reflected here",
    "TotalAmount": 1.00,
    "CurrencyCode": "840",
    "RRN": "307522590956",
    "CardBrand": "Visa",
    "IsoResponseCode": "00",
    "ResponseMessage": "Transaction is approved",
    "PanToken": "1glhritqittv5cslkx5awmljha8cjrntjjnawagki4czpg9qa2",
    "OrderIdentifier": "Your order identifier from the payload should be reflected here"
}
```

```
{
    "TransactionType": 1,
    "Approved": true,
    "AuthorizationCode": "123456",
    "TransactionIdentifier": "Your TransactionIdentifier from the payload should be reflected here",
    "TotalAmount": 1.00,
    "CurrencyCode": "840",
    "RRN": "307522590956",
    "CardBrand": "Visa",
    "IsoResponseCode": "00",
    "ResponseMessage": "Transaction is approved",
    "PanToken": "1glhritqittv5cslkx5awmljha8cjrntjjnawagki4czpg9qa2",
    "OrderIdentifier": "Your order identifier from the payload should be reflected here"
}
```

### Tables

| Endpoint | Description | Type | Method | URL |
| --- | --- | --- | --- | --- |
| Alive | Gateway status | Non-financial | GET | <API Root>/api/alive |
| Auth | Performs an authorization securing funds for later capture. | Financial | POST | <API Root>/api/spi/auth |
| Sale | Performs an authorization with capture. | Financial | POST | <API Root>/api/spi/sale |
| RiskMgmt | Non-financial transaction. Used for 3DS authentication,  to tokenize a card or Fraud Check. | Non-financial | POST | <API Root>/api/spi/riskmgmt |
| Payment | Payment Completion. | Financial | POST | <API Root>/api/spi/payment |
| Capture | Captures a previously authorized transaction. | Financial | POST | <API Root>/api/capture |
| Refund | Refunds a previously authorized transaction | Financial | POST | <API Root>/api/refund |
| Void | Void an authorization. | Financial | POST | <API Root>/api/void |

| Step | Description |
| --- | --- |
| 1.1 | The merchant web server displays the finalized shopping cart to the cardholder. |
| 1.2 | The cardholder checks out. |
| 1.3 | The merchant sends an Auth, Sale, or RiskMgmt request to the Powertranz server with  FraudCheck flag enabled. |
| 1.4 | The Powertranz server, authenticates and validates the request coming from the merchant, generates a SpiToken, and replies to the merchant server withRedirectDataand an IsoResponseCode of SP4. If the request does not pass basic validation an error response will be returned. |
| 1.5 | The RedirectData can be found within the response received from the Auth/Sale/RiskMgmt endpoint. The response received contains an HTML form accompanied by JavaScript code. This code is then injected into an iFrame  which resides within the cardholder's browser, to initiate the subsequent steps .The iFrame, functioning within the cardholder's browser ,facilitates fraud check and interacts with the Powertranz server. |
| 1.6 | Powertranz responds with  FraudCheck results to the merchant server via the cardholder browser. Note that this is not a financial transaction and is the result of Fraud Check only. |
| 1.7 | Based on the response and risk level, the merchant determines if they want to proceed with next steps. |
| 1.8 | Powertranz returns the Auth/Sale payment response to the merchant server. |
| 1.9 | The merchant server then displays the final results to the cardholder browser. If the merchant originally called a Sale, the financial transaction is now complete, and then, following settlement (not controlled by PowerTranz), the cardholder will be billed, and the merchant account will be credited. If the merchant called an Auth, there will be a hold on funds, but a Capture must be sent when the merchant is ready to finalize the transaction and bill the cardholder. |


---

## SPI-Fraud Check - Call Center

**URL:** https://developer.powertranz.com/docs/spi-fraud-check-call-center  
**Path:** `/docs/spi-fraud-check-call-center`

Introduction
This document is intended as a resource for developers to integrate Powertranz into a merchant's website . Tailored to technical audiences, this integration guide explains details about the simplified integration method optimized for Fraud Check support as a security layer and performing financial transactions over the phone ( known as
Call Center
) .
E-Commerce with Fraud Check support Over the Phone
The Powertranz gateway can send financial requests (authorization, sale, refund, or void) to the payment networks for cardholder authorization with Fraud check support .Fraud Check service, gives Merchants the ability to assess potential risks before advancing with authorization.
However, some customers may opt to place orders over the phone for various reasons, such as easier communication or a lack of online access. Powertranz accommodates this scenario, allowing transactions conducted over the phone, also known as Mail Order/Telephone Order (MOTO).
Upon receiving the SPI request with additional fields (to enable Call Center Processing), Powertranz will validate it and coordinate the necessary steps to complete the fraud check.
Following this process, the Powertranz server will inform the merchant of the result, and the Call Center analyst will then make the decision on whether or not to proceed with the financial request.
Available endpoints
Endpoint
Description
Type
Method
URL
Alive
Gateway status
Non-financial
GET
<API Root>/api/alive
Auth
Performs an authorization securing funds for later capture.
Financial
POST
<API Root>/api/spi/auth
Sale
Performs an authorization with capture.
Financial
POST
<API Root>/api/spi/sale
RiskMgmt
Non-financial transaction. Used for 3DS authentication , to tokenize a card or Fraud Check
Non-financial
POST
<API Root>/api/spi/riskmgmt
Payment
Payment Completion
Financial
POST
<API Root>/api/spi/payment
Capture
Captures a previously authorized transaction.
Financial
POST
<API Root>/api/capture
Refund
Refunds a previously authorized transaction
Financial
POST
<API Root>/api/refund
Void
Void an authorization.
Financial
POST
<API Root>/api/void
In general, within the simplified implementation, the merchant will make two calls to endpoints in the Powertranz API.
The first request (Auth, Sale, or RiskMgmt) will initiate the  process and return an authorization SpiToken for subsequent requests.
If the first request is successful, subsequent requests can  be made to the "Payment", "Capture", "Void" and "Refund" endpoints to either cancel or complete the transaction as required.
An ecommerce request with Fraud Check support for call center is initiated by the merchant using "Auth/Sale/RiskMgmt" REST endpoints with
FraudCheck
flag enabled and fraud check object populated.
The "/Auth" or "/Sale" financial request endpoint is called when the merchant
intends
to perform an online financial request after fraud check. If the Payment completion is successful, an Auth requires a follow-up capture to be sent to complete the transaction. A sale will authorize and flag the transaction to be captured without an additional call.
"/RiskMgmt" non-financial request endpoint is called only when the merchant
intends
to perform fraud check before proceeding with any other request using other endpoints.
Transaction Flow
Step
Description
1.1
Cardholder/Merchant connects to Call Center and requests to complete and order over the phone. Call Center performs its due diligence and collects required information.
1.2
Call Center server sends an Auth, Sale, or RiskMgmt request to the Powertranz server with  FraudCheck flag enabled and call center object populated to enable over the phone order processing
1.3
The Powertranz server, authenticates and validates the request coming from the Call Center, generates a SpiToken. If the request does not pass basic validation an error response will be returned. Powertranz responds with  FraudCheck results to the Call Center server . Note that this is not a financial transaction and is the result of Fraud Check only.
1.4
Based on the response and risk level, the merchant determines if they want to proceed with completing the financial transaction. If RiskMgmt endpoint is called initially, the transaction stops at step 1.3 as a financial transaction cannot be performed after calling the RiskMgmt endpoint.
1.5
Powertranz returns the Auth/Sale payment response to the Call Center server. If, originally Sale endpoint was called, the financial transaction is now complete, and then, following settlement (not controlled by Powertranz), the cardholder will be billed, and the merchant account will be credited. If Auth endpoint was called , there will be a hold on funds, but a Capture must be sent  to finalize the transaction and bill the cardholder.
General SPI Flow (non 3DS)
Example
You can use a tool like Postman to call the endpoint with the body you created.
📘
Requirements
Make sure to include the
required headers
.
Here is an example of the body that you might use. Please note, you are required to include additional fields in your request to prompt Powertranz to activate call center processing. Take note of the '
Provider
' '
Mode
' and '
CallerID
' (calling customer phone number) parameters in the following request, as they have indicated to Powertranz that this is a call center request.
JSON
{
"TransactionIdentifier": "{{$guid}}",//GUID needs to be unique example:40511888-ad35-4bba-8dcb-214f493e185c
"TotalAmount": 1,
"CurrencyCode": "840", //Numeric currency code (ISO 4217). 840 = USD
"fraudCheck":true,
"Source": {
"CardPan": "4012000000020006", //Test card
"CardCvv": "323",
"CardExpiration": "2310",
"CardholderName": "John Doe"
},
"OrderIdentifier": "INT-{{$guid}}-Orc",
"AddressMatch": false,
"ExtendedData": {
"fraudCheck": {
"Provider": "Kount",
"Mode": "PhoneOrder",
"CallerId": "5551234567"
}
}
}
If the request is successful  you should receive a similar response to below:
Response
{
"TransactionType": 1,
"Approved": false,
"TransactionIdentifier": "58e27efb-100a-4fa0-b54c-de01582a9bda",
"CardBrand": "Visa",
"IsoResponseCode": "FC0",
"ResponseMessage": "Fraud check complete",
"RiskManagement": {
"FraudCheck": {
"FcProvider": "Kount",
"ResponseCode": "FC0",
"FcResponseCode": "A",
"FcScore": "34",
"FcDetails": {
"ErrorCode": "0",
"Version": "0695",
"Mode": "P",
"TransactionId": "K60T0PQS741V",
"MerchantId": "240001",
"SessionId": "58e27efb100a4fa0b54cde01582a9bda",
"OrderNumber": "Your order identifier from the payload should be reflected here",
"Auto": "A",
"Score": "34",
"Geox": "US",
"Brand": "VISA",
"Velo": "0",
"Vmax": "0",
"Network": "N",
"Kaptcha": "N",
"Emails": "1",
"Cards": "1",
"Devices": "1"
},
"FcTransId": "K60T0PQS741V"
}
},
"PanToken": "837a2c47ikbw9qqv4pda7syb5rgl1qaxnlec2s1w2ag6rmx02r",
"ExternalIdentifier": "Your external identifier from the payload should be reflected here",
"OrderIdentifier": "Your order identifier from the payload should be reflected here)",
"SpiToken": "2a6gl3535wkk4h9vvroftf9xmyhsndvlmisfrd9stmlprlr5cm-iseenw5eb"
}
📘
Note !
It's important to note that the "SpiToken" lives for 5 minutes
If we take a look at the response , it contains IsoResponsemessage as "FC0" and  FcResponseCode as "A" (Approved) .We can interpret this response as successful Fraud check .
To complete the payment portion of the transaction, merchants should call "/payment" and pass the SpiToken in an HTTP Post request. Powertranz will send the transaction to the relevant payment network and reply to the merchant.
📘
The payment completion request does not require PowerTranz-PowerTranzId and PowerTranz-PowerTranzPassword values in the header
📘
The payment completion request will be declined by default if the FCResponseCode is D (Declined). Consequently, there is no need to initiate the payment completion if the Fraud Check is unsuccessful.
For this request, the payload is just the SPI Token surrounded by quotes.
JSON
"SPI_TOKEN"
If successful, the response will look like this:
/Payment Response
{
"TransactionType": 1,
"Approved": true,
"AuthorizationCode": "123456",
"TransactionIdentifier": "Your TransactionIdentifier from the payload should be reflected here",
"TotalAmount": 1.00,
"CurrencyCode": "840",
"RRN": "307522590956",
"CardBrand": "Visa",
"IsoResponseCode": "00",
"ResponseMessage": "Transaction is approved",
"PanToken": "1glhritqittv5cslkx5awmljha8cjrntjjnawagki4czpg9qa2",
"OrderIdentifier": "Your order identifier from the payload should be reflected here"
}
Above response has approved flag  as true and the IsoResponseCode  is "00". We can interpret this response as an approved authorization.
💬 We're here to help!
If you get stuck,
shoot us an email
.

### Code Examples

```
{  
     "TransactionIdentifier": "{{$guid}}",//GUID needs to be unique example:40511888-ad35-4bba-8dcb-214f493e185c  
     "TotalAmount": 1,  
     "CurrencyCode": "840", //Numeric currency code (ISO 4217). 840 = USD  
   	"fraudCheck":true,  
     "Source": {  
         "CardPan": "4012000000020006", //Test card  
         "CardCvv": "323",  
         "CardExpiration": "2310",  
         "CardholderName": "John Doe"  
     },  
     "OrderIdentifier": "INT-{{$guid}}-Orc",  
     "AddressMatch": false,  
     "ExtendedData": {  
       "fraudCheck": {  
       "Provider": "Kount",  
       "Mode": "PhoneOrder",  
       "CallerId": "5551234567"  
     }  
     }  
 }
```

```
{  
     "TransactionIdentifier": "{{$guid}}",//GUID needs to be unique example:40511888-ad35-4bba-8dcb-214f493e185c  
     "TotalAmount": 1,  
     "CurrencyCode": "840", //Numeric currency code (ISO 4217). 840 = USD  
   	"fraudCheck":true,  
     "Source": {  
         "CardPan": "4012000000020006", //Test card  
         "CardCvv": "323",  
         "CardExpiration": "2310",  
         "CardholderName": "John Doe"  
     },  
     "OrderIdentifier": "INT-{{$guid}}-Orc",  
     "AddressMatch": false,  
     "ExtendedData": {  
       "fraudCheck": {  
       "Provider": "Kount",  
       "Mode": "PhoneOrder",  
       "CallerId": "5551234567"  
     }  
     }  
 }
```

```
{
  "TransactionType": 1,
  "Approved": false,
  "TransactionIdentifier": "58e27efb-100a-4fa0-b54c-de01582a9bda",
  "CardBrand": "Visa",
  "IsoResponseCode": "FC0",
  "ResponseMessage": "Fraud check complete",
  "RiskManagement": {
    "FraudCheck": {
      "FcProvider": "Kount",
      "ResponseCode": "FC0",
      "FcResponseCode": "A",
      "FcScore": "34",
      "FcDetails": {
        "ErrorCode": "0",
        "Version": "0695",
        "Mode": "P",
        "TransactionId": "K60T0PQS741V",
        "MerchantId": "240001",
        "SessionId": "58e27efb100a4fa0b54cde01582a9bda",
        "OrderNumber": "Your order identifier from the payload should be reflected here",
        "Auto": "A",
        "Score": "34",
        "Geox": "US",
        "Brand": "VISA",
        "Velo": "0",
        "Vmax": "0",
        "Network": "N",
        "Kaptcha": "N",
        "Emails": "1",
        "Cards": "1",
        "Devices": "1"
      },
      "FcTransId": "K60T0PQS741V"
    }
  },
  "PanToken": "837a2c47ikbw9qqv4pda7syb5rgl1qaxnlec2s1w2ag6rmx02r",
  "ExternalIdentifier": "Your external identifier from the payload should be reflected here",
  "OrderIdentifier": "Your order identifier from the payload should be reflected here)",
  "SpiToken": "2a6gl3535wkk4h9vvroftf9xmyhsndvlmisfrd9stmlprlr5cm-iseenw5eb"
}
```

```
{
  "TransactionType": 1,
  "Approved": false,
  "TransactionIdentifier": "58e27efb-100a-4fa0-b54c-de01582a9bda",
  "CardBrand": "Visa",
  "IsoResponseCode": "FC0",
  "ResponseMessage": "Fraud check complete",
  "RiskManagement": {
    "FraudCheck": {
      "FcProvider": "Kount",
      "ResponseCode": "FC0",
      "FcResponseCode": "A",
      "FcScore": "34",
      "FcDetails": {
        "ErrorCode": "0",
        "Version": "0695",
        "Mode": "P",
        "TransactionId": "K60T0PQS741V",
        "MerchantId": "240001",
        "SessionId": "58e27efb100a4fa0b54cde01582a9bda",
        "OrderNumber": "Your order identifier from the payload should be reflected here",
        "Auto": "A",
        "Score": "34",
        "Geox": "US",
        "Brand": "VISA",
        "Velo": "0",
        "Vmax": "0",
        "Network": "N",
        "Kaptcha": "N",
        "Emails": "1",
        "Cards": "1",
        "Devices": "1"
      },
      "FcTransId": "K60T0PQS741V"
    }
  },
  "PanToken": "837a2c47ikbw9qqv4pda7syb5rgl1qaxnlec2s1w2ag6rmx02r",
  "ExternalIdentifier": "Your external identifier from the payload should be reflected here",
  "OrderIdentifier": "Your order identifier from the payload should be reflected here)",
  "SpiToken": "2a6gl3535wkk4h9vvroftf9xmyhsndvlmisfrd9stmlprlr5cm-iseenw5eb"
}
```

```
"SPI_TOKEN"
```

```
"SPI_TOKEN"
```

```
{
    "TransactionType": 1,
    "Approved": true,
    "AuthorizationCode": "123456",
    "TransactionIdentifier": "Your TransactionIdentifier from the payload should be reflected here",
    "TotalAmount": 1.00,
    "CurrencyCode": "840",
    "RRN": "307522590956",
    "CardBrand": "Visa",
    "IsoResponseCode": "00",
    "ResponseMessage": "Transaction is approved",
    "PanToken": "1glhritqittv5cslkx5awmljha8cjrntjjnawagki4czpg9qa2",
    "OrderIdentifier": "Your order identifier from the payload should be reflected here"
}
```

```
{
    "TransactionType": 1,
    "Approved": true,
    "AuthorizationCode": "123456",
    "TransactionIdentifier": "Your TransactionIdentifier from the payload should be reflected here",
    "TotalAmount": 1.00,
    "CurrencyCode": "840",
    "RRN": "307522590956",
    "CardBrand": "Visa",
    "IsoResponseCode": "00",
    "ResponseMessage": "Transaction is approved",
    "PanToken": "1glhritqittv5cslkx5awmljha8cjrntjjnawagki4czpg9qa2",
    "OrderIdentifier": "Your order identifier from the payload should be reflected here"
}
```

### Tables

| Endpoint | Description | Type | Method | URL |
| --- | --- | --- | --- | --- |
| Alive | Gateway status | Non-financial | GET | <API Root>/api/alive |
| Auth | Performs an authorization securing funds for later capture. | Financial | POST | <API Root>/api/spi/auth |
| Sale | Performs an authorization with capture. | Financial | POST | <API Root>/api/spi/sale |
| RiskMgmt | Non-financial transaction. Used for 3DS authentication , to tokenize a card or Fraud Check | Non-financial | POST | <API Root>/api/spi/riskmgmt |
| Payment | Payment Completion | Financial | POST | <API Root>/api/spi/payment |
| Capture | Captures a previously authorized transaction. | Financial | POST | <API Root>/api/capture |
| Refund | Refunds a previously authorized transaction | Financial | POST | <API Root>/api/refund |
| Void | Void an authorization. | Financial | POST | <API Root>/api/void |

| Step | Description |
| --- | --- |
| 1.1 | Cardholder/Merchant connects to Call Center and requests to complete and order over the phone. Call Center performs its due diligence and collects required information. |
| 1.2 | Call Center server sends an Auth, Sale, or RiskMgmt request to the Powertranz server with  FraudCheck flag enabled and call center object populated to enable over the phone order processing |
| 1.3 | The Powertranz server, authenticates and validates the request coming from the Call Center, generates a SpiToken. If the request does not pass basic validation an error response will be returned. Powertranz responds with  FraudCheck results to the Call Center server . Note that this is not a financial transaction and is the result of Fraud Check only. |
| 1.4 | Based on the response and risk level, the merchant determines if they want to proceed with completing the financial transaction. If RiskMgmt endpoint is called initially, the transaction stops at step 1.3 as a financial transaction cannot be performed after calling the RiskMgmt endpoint. |
| 1.5 | Powertranz returns the Auth/Sale payment response to the Call Center server. If, originally Sale endpoint was called, the financial transaction is now complete, and then, following settlement (not controlled by Powertranz), the cardholder will be billed, and the merchant account will be credited. If Auth endpoint was called , there will be a hold on funds, but a Capture must be sent  to finalize the transaction and bill the cardholder. |


---

## SPI-Fraud Check - No Data Collection

**URL:** https://developer.powertranz.com/docs/spi-fraud-check-no-data-collection  
**Path:** `/docs/spi-fraud-check-no-data-collection`

Introduction
This document is intended as a resource for developers to integrate Powertranz into a merchant's website . Tailored to technical audiences, this integration guide explains details about the simplified integration method optimized for Fraud Check support as a security layer and performing financial transactions in real time without browser redirection for real time transactions. Note that this method does not support 3DS or HPP and the merchant is responsible for handling their own Device Data Collection (DDC) where required.
E-Commerce with Fraud Check support with No Data Collection
The Powertranz gateway can send financial requests (authorization, sale) to the payment networks for cardholder authorization with Fraud Check support. The Fraud Check service gives Merchants the ability to assess potential risks before advancing with authorization.
The standard SPI Fraud Check integration involves browser redirection where Powertranz handles the device data collection process. Using the No Data Collection option allows the merchant to handle the DDC separately and link the two using a Session ID related to the Transaction ID of the financial authorization when sending the DDC to Kount.
Upon receiving the SPI request with additional fields required Powertranz will validate it and coordinate the necessary steps to complete the fraud check.
Following this process, the Powertranz server will inform the merchant of the result, and the merchant will then make the decision on whether or not to proceed with Payment Completion to initiate the financial transaction.
Available endpoints
Endpoint
Description
Type
Method
URL
Alive
Gateway status
Non-financial
GET
<API Root>/api/alive
Auth
Performs an authorization securing funds for later capture.
Financial
POST
<API Root>/api/spi/auth
Sale
Performs an authorization with capture.
Financial
POST
<API Root>/api/spi/sale
RiskMgmt
Non-financial transaction. Used for 3DS authentication , to tokenize a card or Fraud Check
Non-financial
POST
<API Root>/api/spi/riskmgmt
Payment
Payment Completion
Financial
POST
<API Root>/api/spi/payment
Capture
Captures a previously authorized transaction.
Financial
POST
<API Root>/api/capture
Refund
Refunds a previously authorized transaction
Financial
POST
<API Root>/api/refund
Void
Void an authorization.
Financial
POST
<API Root>/api/void
In general, within the simplified implementation, the merchant will make two calls to endpoints in the Powertranz API.
The first request (Auth, Sale, or RiskMgmt) will initiate the process and return an authorization SpiToken for subsequent requests.
If the first request is successful, subsequent requests can be made to the "Payment", "Capture", "Void" and "Refund" endpoints to either cancel or complete the transaction as required.
An ecommerce request with Fraud Check support No Data Collection is initiated by the merchant using "Auth/Sale/RiskMgmt" REST endpoints with the
FraudCheck
flag enabled and fraud check object populated.
The "/Auth" or "/Sale" financial request endpoint is called when the merchant
intends
to perform an online financial request after fraud check. If the Payment completion is successful, an Auth requires a follow-up capture to be sent to complete the transaction. A sale will authorize and flag the transaction to be captured without an additional call.
"/RiskMgmt" non-financial request endpoint is called only when the merchant
intends
to perform fraud check before proceeding with any other request using other endpoints.
Transaction Flow
Step
Description
1.1
The cardholder finalizes their sale and checks out.
1.2
Merchant server invokes the Device Data Collector process (not mandatory but strongly recommended).
1.3
Merchant server sends an Auth, Sale, or RiskMgmt request to the Powertranz server with  FraudCheck flag enabled and Fraud Check object populated with Method: NoDataCollection to enable a fraud check request without integrated DDC
1.4
The Powertranz server, authenticates and validates the request coming from the merchant, generates a SpiToken. If the request does not pass basic validation an error response will be returned. Powertranz responds with FraudCheck results to the merchant server . Note that this is not a financial transaction and is the result of Fraud Check only.
1.5
Based on the response and risk level, the merchant determines if they want to proceed with completing the financial transaction. If RiskMgmt endpoint is called initially, the transaction stops at step 1.4 as a financial transaction cannot be performed after calling the RiskMgmt endpoint.
1.6
Powertranz returns the Auth/Sale payment response to the merchant server. If, originally Sale endpoint was called, the financial transaction is now complete, and then, following settlement (not controlled by Powertranz), the cardholder will be billed, and the merchant account will be credited. If Auth endpoint was called , there will be a hold on funds, but a Capture must be sent to finalize the transaction and bill the cardholder.
General SPI Flow (non 3DS)
📘
Requirements
To link the Device Data Collection to the financial authorization, use the TransactionIdentifier without the dashes as the Session ID that is sent to Kount.
Transaction ID
for the Auth/Sale/RiskMgmt request is:
724334bf-01e6-456d-8eb9-d8806d15c3c5
Session ID
for DDC is:
724334bf01e6456d8eb9d8806d15c3c5
If you require additional information on the Device Data Collector process, please reach out to the
Powertranz support team
.
Example
You can use a tool like Postman to call the endpoint with the body you created.
📘
Requirements
Make sure to include the
required headers
.
Here is an example of the body that you might use. Please note, you are required to include additional fields in your request to prompt Powertranz to activate No Data Collection processing. Take note of the mandatory '
Provider
' and '
Mode
' parameters, and the optional '
IPAddress
' parameter in the following request.
JSON
{
"TransactionIdentifier": "{{$guid}}",//GUID needs to be unique example:40511888-ad35-4bba-8dcb-214f493e185c
"TotalAmount": 1,
"CurrencyCode": "840", //Numeric currency code (ISO 4217). 840 = USD
"FraudCheck":true,
"Source": {
"CardPan": "4012000000020006", //Test card
"CardCvv": "323",
"CardExpiration": "2310",
"CardholderName": "John Doe"
},
"OrderIdentifier": "INT-{{$guid}}-Orc",
"AddressMatch": false,
"ExtendedData": {
"fraudCheck": {
"Provider": "Kount",
"Mode": "NoDataCollection",
"IPAddress: "199.199.199.199"
}
}
}
If the request is successful you should receive a similar response to below:
Response
{
"TransactionType": 1,
"Approved": false,
"TransactionIdentifier": "58e27efb-100a-4fa0-b54c-de01582a9bda",
"TotalAmount": 1,
"CurrencyCode": "840",
"CardBrand": "Visa",
"IsoResponseCode": "FC0",
"ResponseMessage": "Fraud check complete",
"RiskManagement": {
"FraudCheck": {
"FcProvider": "Kount",
"ResponseCode": "FC0",
"FcResponseCode": "A",
"FcScore": "34",
"FcDetails": {
"ErrorCode": "0",
"Version": "0695",
"Mode": "Q",
"TransactionId": "K60T0PQS741V",
"MerchantId": "240001",
"SessionId": "58e27efb100a4fa0b54cde01582a9bda",
"OrderNumber": "Your order identifier from the payload should be reflected here",
"Auto": "A",
"Score": "34",
"Geox": "US",
"Brand": "VISA",
"Velo": "0",
"Vmax": "0",
"Network": "N",
"Kaptcha": "N",
"Emails": "1",
"Cards": "1",
"Devices": "1",
"DeviceLayers": "....",
"LocalTime": " ",
"Site": "DEFAULT"
},
"FcTransId": "K60T0PQS741V"
}
},
"PanToken": "837a2c47ikbw9qqv4pda7syb5rgl1qaxnlec2s1w2ag6rmx02r",
"ExternalIdentifier": "Your external identifier from the payload should be reflected here",
"OrderIdentifier": "Your order identifier from the payload should be reflected here)",
"SpiToken": "2a6gl3535wkk4h9vvroftf9xmyhsndvlmisfrd9stmlprlr5cm-iseenw5eb"
}
📘
Note !
It's important to note that the "SpiToken" lives for 5 minutes
If we take a look at the response , it contains IsoResponsemessage as "FC0" and  FcResponseCode as "A" (Approved) .We can interpret this response as successful Fraud check .
To complete the payment portion of the transaction, merchants should call "/payment" and pass the SpiToken in an HTTP Post request. Powertranz will send the transaction to the relevant payment network and reply to the merchant.
📘
The payment completion request does not require PowerTranz-PowerTranzId and PowerTranz-PowerTranzPassword values in the header
📘
The payment completion request will be declined by default if the FCResponseCode is D (Declined). Consequently, there is no need to initiate the payment completion if the Fraud Check is unsuccessful.
For this request, the payload is just the SPI Token surrounded by quotes.
JSON
"SPI_TOKEN"
If successful, the response will look like this:
/Payment Response
{
"TransactionType": 1,
"Approved": true,
"AuthorizationCode": "123456",
"TransactionIdentifier": "Your TransactionIdentifier from the payload should be reflected here",
"TotalAmount": 1.00,
"CurrencyCode": "840",
"RRN": "307522590956",
"CardBrand": "Visa",
"IsoResponseCode": "00",
"ResponseMessage": "Transaction is approved",
"PanToken": "1glhritqittv5cslkx5awmljha8cjrntjjnawagki4czpg9qa2",
"OrderIdentifier": "Your order identifier from the payload should be reflected here"
}
Above response has the Approved flag as true and the IsoResponseCode is "00". We can interpret this response as an approved authorization.
💬 We're here to help!
If you get stuck,
shoot us an email
.

### Code Examples

```
{  
     "TransactionIdentifier": "{{$guid}}",//GUID needs to be unique example:40511888-ad35-4bba-8dcb-214f493e185c  
     "TotalAmount": 1,  
     "CurrencyCode": "840", //Numeric currency code (ISO 4217). 840 = USD  
   	"FraudCheck":true,  
     "Source": {  
         "CardPan": "4012000000020006", //Test card  
         "CardCvv": "323",  
         "CardExpiration": "2310",  
         "CardholderName": "John Doe"  
     },  
     "OrderIdentifier": "INT-{{$guid}}-Orc",  
     "AddressMatch": false,  
     "ExtendedData": {  
       "fraudCheck": {  
       "Provider": "Kount",  
       "Mode": "NoDataCollection",  
       "IPAddress: "199.199.199.199"  
     }  
     }  
 }
```

```
{  
     "TransactionIdentifier": "{{$guid}}",//GUID needs to be unique example:40511888-ad35-4bba-8dcb-214f493e185c  
     "TotalAmount": 1,  
     "CurrencyCode": "840", //Numeric currency code (ISO 4217). 840 = USD  
   	"FraudCheck":true,  
     "Source": {  
         "CardPan": "4012000000020006", //Test card  
         "CardCvv": "323",  
         "CardExpiration": "2310",  
         "CardholderName": "John Doe"  
     },  
     "OrderIdentifier": "INT-{{$guid}}-Orc",  
     "AddressMatch": false,  
     "ExtendedData": {  
       "fraudCheck": {  
       "Provider": "Kount",  
       "Mode": "NoDataCollection",  
       "IPAddress: "199.199.199.199"  
     }  
     }  
 }
```

```
{
  "TransactionType": 1,
  "Approved": false,
  "TransactionIdentifier": "58e27efb-100a-4fa0-b54c-de01582a9bda",
  "TotalAmount": 1,
  "CurrencyCode": "840",
  "CardBrand": "Visa",
  "IsoResponseCode": "FC0",
  "ResponseMessage": "Fraud check complete",
  "RiskManagement": {
    "FraudCheck": {
      "FcProvider": "Kount",
      "ResponseCode": "FC0",
      "FcResponseCode": "A",
      "FcScore": "34",
      "FcDetails": {
        "ErrorCode": "0",
        "Version": "0695",
        "Mode": "Q",
        "TransactionId": "K60T0PQS741V",
        "MerchantId": "240001",
        "SessionId": "58e27efb100a4fa0b54cde01582a9bda",
        "OrderNumber": "Your order identifier from the payload should be reflected here",
        "Auto": "A",
        "Score": "34",
        "Geox": "US",
        "Brand": "VISA",
        "Velo": "0",
        "Vmax": "0",
        "Network": "N",
        "Kaptcha": "N",
        "Emails": "1",
        "Cards": "1",
        "Devices": "1",
        "DeviceLayers": "....",
        "LocalTime": " ",
        "Site": "DEFAULT"
      },
      "FcTransId": "K60T0PQS741V"
    }
  },
  "PanToken": "837a2c47ikbw9qqv4pda7syb5rgl1qaxnlec2s1w2ag6rmx02r",
  "ExternalIdentifier": "Your external identifier from the payload should be reflected here",
  "OrderIdentifier": "Your order identifier from the payload should be reflected here)",
  "SpiToken": "2a6gl3535wkk4h9vvroftf9xmyhsndvlmisfrd9stmlprlr5cm-iseenw5eb"
}
```

```
{
  "TransactionType": 1,
  "Approved": false,
  "TransactionIdentifier": "58e27efb-100a-4fa0-b54c-de01582a9bda",
  "TotalAmount": 1,
  "CurrencyCode": "840",
  "CardBrand": "Visa",
  "IsoResponseCode": "FC0",
  "ResponseMessage": "Fraud check complete",
  "RiskManagement": {
    "FraudCheck": {
      "FcProvider": "Kount",
      "ResponseCode": "FC0",
      "FcResponseCode": "A",
      "FcScore": "34",
      "FcDetails": {
        "ErrorCode": "0",
        "Version": "0695",
        "Mode": "Q",
        "TransactionId": "K60T0PQS741V",
        "MerchantId": "240001",
        "SessionId": "58e27efb100a4fa0b54cde01582a9bda",
        "OrderNumber": "Your order identifier from the payload should be reflected here",
        "Auto": "A",
        "Score": "34",
        "Geox": "US",
        "Brand": "VISA",
        "Velo": "0",
        "Vmax": "0",
        "Network": "N",
        "Kaptcha": "N",
        "Emails": "1",
        "Cards": "1",
        "Devices": "1",
        "DeviceLayers": "....",
        "LocalTime": " ",
        "Site": "DEFAULT"
      },
      "FcTransId": "K60T0PQS741V"
    }
  },
  "PanToken": "837a2c47ikbw9qqv4pda7syb5rgl1qaxnlec2s1w2ag6rmx02r",
  "ExternalIdentifier": "Your external identifier from the payload should be reflected here",
  "OrderIdentifier": "Your order identifier from the payload should be reflected here)",
  "SpiToken": "2a6gl3535wkk4h9vvroftf9xmyhsndvlmisfrd9stmlprlr5cm-iseenw5eb"
}
```

```
"SPI_TOKEN"
```

```
"SPI_TOKEN"
```

```
{
    "TransactionType": 1,
    "Approved": true,
    "AuthorizationCode": "123456",
    "TransactionIdentifier": "Your TransactionIdentifier from the payload should be reflected here",
    "TotalAmount": 1.00,
    "CurrencyCode": "840",
    "RRN": "307522590956",
    "CardBrand": "Visa",
    "IsoResponseCode": "00",
    "ResponseMessage": "Transaction is approved",
    "PanToken": "1glhritqittv5cslkx5awmljha8cjrntjjnawagki4czpg9qa2",
    "OrderIdentifier": "Your order identifier from the payload should be reflected here"
}
```

```
{
    "TransactionType": 1,
    "Approved": true,
    "AuthorizationCode": "123456",
    "TransactionIdentifier": "Your TransactionIdentifier from the payload should be reflected here",
    "TotalAmount": 1.00,
    "CurrencyCode": "840",
    "RRN": "307522590956",
    "CardBrand": "Visa",
    "IsoResponseCode": "00",
    "ResponseMessage": "Transaction is approved",
    "PanToken": "1glhritqittv5cslkx5awmljha8cjrntjjnawagki4czpg9qa2",
    "OrderIdentifier": "Your order identifier from the payload should be reflected here"
}
```

### Tables

| Endpoint | Description | Type | Method | URL |
| --- | --- | --- | --- | --- |
| Alive | Gateway status | Non-financial | GET | <API Root>/api/alive |
| Auth | Performs an authorization securing funds for later capture. | Financial | POST | <API Root>/api/spi/auth |
| Sale | Performs an authorization with capture. | Financial | POST | <API Root>/api/spi/sale |
| RiskMgmt | Non-financial transaction. Used for 3DS authentication , to tokenize a card or Fraud Check | Non-financial | POST | <API Root>/api/spi/riskmgmt |
| Payment | Payment Completion | Financial | POST | <API Root>/api/spi/payment |
| Capture | Captures a previously authorized transaction. | Financial | POST | <API Root>/api/capture |
| Refund | Refunds a previously authorized transaction | Financial | POST | <API Root>/api/refund |
| Void | Void an authorization. | Financial | POST | <API Root>/api/void |

| Step | Description |
| --- | --- |
| 1.1 | The cardholder finalizes their sale and checks out. |
| 1.2 | Merchant server invokes the Device Data Collector process (not mandatory but strongly recommended). |
| 1.3 | Merchant server sends an Auth, Sale, or RiskMgmt request to the Powertranz server with  FraudCheck flag enabled and Fraud Check object populated with Method: NoDataCollection to enable a fraud check request without integrated DDC |
| 1.4 | The Powertranz server, authenticates and validates the request coming from the merchant, generates a SpiToken. If the request does not pass basic validation an error response will be returned. Powertranz responds with FraudCheck results to the merchant server . Note that this is not a financial transaction and is the result of Fraud Check only. |
| 1.5 | Based on the response and risk level, the merchant determines if they want to proceed with completing the financial transaction. If RiskMgmt endpoint is called initially, the transaction stops at step 1.4 as a financial transaction cannot be performed after calling the RiskMgmt endpoint. |
| 1.6 | Powertranz returns the Auth/Sale payment response to the merchant server. If, originally Sale endpoint was called, the financial transaction is now complete, and then, following settlement (not controlled by Powertranz), the cardholder will be billed, and the merchant account will be credited. If Auth endpoint was called , there will be a hold on funds, but a Capture must be sent to finalize the transaction and bill the cardholder. |


---

## SPI-HPP

**URL:** https://developer.powertranz.com/docs/spi-hpp-1  
**Path:** `/docs/spi-hpp-1`

Introduction
This guide will walk you through simplified payment integration method for 3DS e-commerce transactions.
How HPP Works in General ?
When a customer is ready to make a payment on your e-commerce website, they click on the "Checkout" or "Payment" button. Instead of collecting payment information directly on your website, the customer is redirected to the secure hosted payment page provided by Powertranz. This ensures that the payment data never reaches your website, reducing security risks.
On the hosted payment page, the customer enters their payment information, such as credit card details, billing address, and any other required data and the payment information entered by the customer is securely transmitted to Powertranz for processing. After the payment is approved, the customer is redirected back to your e-commerce website.
Available endpoints
Endpoint
Description
Type
Method
URL
Alive
Gateway status
Non-financial
GET
<API Root>/api/alive
Auth
Performs an authorization securing funds for later capture.
Financial
POST
<API Root>/api/spi/auth
Sale
Performs an authorization with capture.
Financial
POST
<API Root>/api/spi/sale
RiskMgmt
Non-financial transaction. Used for 3DS authentication, to tokenize a card or Fraud Check.
Non-financial
POST
<API Root>/api/spi/riskmgmt
Payment
Payment Completion for
3DS pre-authenticated
sale or authorization
transactions.
Financial
POST
<API Root>/api/spi/payment
Capture
Captures a previously authorized transaction.
Financial
POST
<API Root>/api/capture
Refund
Refunds a previously authorized transaction
Financial
POST
<API Root>/api/refund
Void
Void an authorization.
Financial
POST
<API Root>/api/void
With this implementation, the merchant will make multiple calls to endpoints in the Powertranz API.
The first request (Auth, Sale, or RiskMgmt) will initiate the authentication process and return an authorization SpiToken for subsequent requests.
If the first request is successful, subsequent requests can  be made to the "Payment", "Capture", "Void" and "Refund" endpoints to either cancel or complete the transaction as required.
Transaction Flow
Step
Description
1.1
The merchant web server displays the finalized shopping cart to the cardholder.
1.2
The cardholder checks out.
1.3
The merchant sends an Auth, Sale, or RiskMgmt request to the Powertranz server, which includes a
hosted
page set and name
. The relevant cardholder and payment details will be collected on the hosted page.
1.4
Powertranz authenticates the request coming from the merchant, generates a SpiToken, and replies to the merchant server with
RedirectData
. An IsoResponseCode of SP4 is returned if the request passes basic validation.
1.5
The Redirect Data can be found within the response received from the Auth/Sale/RiskMgmt endpoint. The response received contains an HTML form accompanied by JavaScript code. This code is then injected into an iFrame  which resides within the cardholder's browser, to initiate the subsequent steps .The iFrame, functioning within the cardholder's browser, interacts with Powertranz and will display the hosted page (HPP).                                                                               The cardholder enters credit card details and billing information then submits them by pressing "Confirm Payment"
1.6
Powertranz processes the request and responds back  to the merchant server via the cardholder browser. Note that this is not a financial transaction but a confirmation that cardholder data was collected. Expected IsoResponseCode is HP0.
1.7
A payment completion is sent using the SpiToken and  Payment endpoint.The payment completion needs to be sent within 5 minutes. After 5 minutes, the SpiToken will be unavailable. The authorization request is then sent from the Powertranz server to the processor and to the issuing bank.
1.8
Powertranz returns the Auth/Sale payment response to the merchant server.
1.9
The merchant server then displays the final results to the cardholder browser. If the merchant originally called a Sale, the financial transaction is now complete, and then, following settlement (controlled by PowerTranz), the cardholder will be billed, and the merchant account will be credited. If the merchant called an Auth, there will be a hold on funds, but a Capture must be sent when the merchant is ready to finalize the transaction and bill the cardholder.
General SPI Flow
Example
You can use a tool like Postman to call the endpoint with the body you created.
📘
Requirements
Make sure to include the
required headers
.
Here is an example of the body that you might use:
If using postman, the variable "{{$guid}}" generates a unique GUID.
JSON
{
"TransactionIdentifier": "{{$guid}}",//GUID needs to be unique example:40511888-ad35-4bba-8dcb-214f493e185c
"TotalAmount": 1,
"CurrencyCode": "840", //Numeric currency code (ISO 4217). 840 = USD
"ThreeDSecure": false, //This must be set to false
"OrderIdentifier": "INT-{{$guid}}-Orc",
"AddressMatch": false,
"ExtendedData": {
"HostedPage": {
"PageSet": "YourPageSet",
"PageName": "YourPageName"
},
"MerchantResponseUrl": "{{MERCHANT_URL}}" //Please use a valid URL. PowerTranz's servers will send
//a response to the merchant response url. It's a callback URL.
}
}
📘
Note !
The hosted page is created using the Powertranz merchant portal. Please contact our
support team
for details.
Pages created in Powertranz Merchant Portal MUST contain the ‘PTZ/’ prefix in the Page Set request. If this prefix is missing, the transaction will fail, and the Hosted Payment Page will not be loaded correctly.
If the request is successful, Powertranz should produce a similar response to this one:
Response
{
"TransactionType": 1,
"Approved": false,
"TransactionIdentifier": "Your GUID from the payload should be reflected here",
"TotalAmount": 1.00,
"CurrencyCode": "840",
"IsoResponseCode": "SP4",
"ResponseMessage": "SPI Preprocessing complete",
"OrderIdentifier": "Your order identifier from the payload should be reflected here",
"RedirectData": "<!DOCTYPE html><html><head></head><body>...</body></html>",
"SpiToken": "SPI TOKEN will be here"
}
The IsoResponseCode SP4, as referenced
here
, lets you know that the SPI Preprocessing was completed. The response generated from the /Auth endpoint will include "RedirectData" and a  "SpiToken" that you will need for subsequent requests.
📘
Note !
It's important to note that the "SpiToken" lives for 5 minutes
Injecting RedirectData into CHB in iFrame
As step 1.4 (image above) indicated, we must take the RedirectData from the response and present it to the cardholder browser (CHB) inside an iFrame.
We can achieve this by rendering in the cardholder browser the following HTML code.
HTML
<iframe srcdoc="{RedirectData}" frameborder="0" width="100%" height="500"></iframe>
Once the RedirectData has been bound to the Iframe, the process will continue in the context of the Iframe.
The HPP form will appear in the iFrame, and the cardholder will enter credit card details and billing information.
Once the cardholder enters the required information and confirms payment, the Iframe context will post details to Powertranz.
Powertranz process the transaction and iFrame inside cardholder browser returns the response  to the "MerchantResponseUrl" posted originally in spi/Auth payload. The response should look like below:
JSON
{
"TransactionType": 1,
"Approved": false,
"TransactionIdentifier": "Your TransactionIdentifier from the payload should be reflected here",
"TotalAmount": 2.0,
"CurrencyCode": "978",
"IsoResponseCode": "HP0",
"ResponseMessage": "HPP preprocessing complete",
"OrderIdentifier": "Your order identifier from the payload should be reflected here",
"SpiToken": "1gs2sfyhhi744o98f2uxmxd5w5jw7tbsflkth3rmvav520gqgto-iseenw5eb",
"BillingAddress": {
"FirstName": "John",
"LastName": "Smith",
"Line1": "17 Cherry Tree Lane",
"City": "London",
"PostalCode": "123456",
"CountryCode": "",
"EmailAddress": "",
"PhoneNumber": "555-5555"
}
}
At this stage, we are done with the cardholder browser and are currently located at point 1.6 from the integration flow.
We must now remove the iFrame as its lifespan is intended to be very short-lived and transparent to the cardholder browser.
Please note, iFrames, for security reasons, block multiple things, such as session cookies, etc... So it is essential to include a redirect to exit the iFrame.
For example, the following code would exit out of the MerchantResponseUrl in the iFrame to your final result page.
MerchantResponseUrl.html
<script>
window.onload = redirectParent;
function redirectParent() {
window.parent.location = './AuthenticationResult'; //Adjust the page location to your needs
}
</script>
What's next?
Now, we can proceed with payment request based on the response data.to complete the payment portion of the transaction, merchants should call "/payment" and pass the SpiToken in an HTTP Post request. PowerTranz will send the transaction to the relevant payment network and reply to the merchant.
📘
The payment completion request does not require PowerTranz-PowerTranzId and PowerTranz-PowerTranzPassword values in the header
For this request, the payload is just the SPI Token surrounded by quotes.
JSON
"SPI_TOKEN"
If successful, the response will look like this:
/Payment Response
{
"TransactionType": 1,
"Approved": true,
"AuthorizationCode": "123456",
"TransactionIdentifier": "Your TransactionIdentifier from the payload should be reflected here",
"TotalAmount": 1.00,
"CurrencyCode": "840",
"RRN": "307522590956",
"CardBrand": "Visa",
"IsoResponseCode": "00",
"ResponseMessage": "Transaction is approved",
"PanToken": "1glhritqi5ttv5cslkx5awmljha8cjrntjjnawagki4czpg9qap",
"OrderIdentifier": "Your order identifier from the payload should be reflected here"
}
If we take a look at the above response the approved flag is true and the IsoResponseCode  is "00"  . We can interpret this response as an approved authorization.
Don't forget to call "/Capture" for settlement.
💬 We're here to help!
If you get stuck,
shoot us an email
.

### Code Examples

```
{
    "TransactionIdentifier": "{{$guid}}",//GUID needs to be unique example:40511888-ad35-4bba-8dcb-214f493e185c
    "TotalAmount": 1,
    "CurrencyCode": "840", //Numeric currency code (ISO 4217). 840 = USD 
    "ThreeDSecure": false, //This must be set to false
    "OrderIdentifier": "INT-{{$guid}}-Orc",
    "AddressMatch": false,
    "ExtendedData": {
      
          "HostedPage": {
            "PageSet": "YourPageSet",
            "PageName": "YourPageName"
        },
        "MerchantResponseUrl": "{{MERCHANT_URL}}" //Please use a valid URL. PowerTranz's servers will send 
         //a response to the merchant response url. It's a callback URL.
    }
}
```

```
{
    "TransactionIdentifier": "{{$guid}}",//GUID needs to be unique example:40511888-ad35-4bba-8dcb-214f493e185c
    "TotalAmount": 1,
    "CurrencyCode": "840", //Numeric currency code (ISO 4217). 840 = USD 
    "ThreeDSecure": false, //This must be set to false
    "OrderIdentifier": "INT-{{$guid}}-Orc",
    "AddressMatch": false,
    "ExtendedData": {
      
          "HostedPage": {
            "PageSet": "YourPageSet",
            "PageName": "YourPageName"
        },
        "MerchantResponseUrl": "{{MERCHANT_URL}}" //Please use a valid URL. PowerTranz's servers will send 
         //a response to the merchant response url. It's a callback URL.
    }
}
```

```
{
    "TransactionType": 1,
    "Approved": false,
    "TransactionIdentifier": "Your GUID from the payload should be reflected here",
    "TotalAmount": 1.00,
    "CurrencyCode": "840",
    "IsoResponseCode": "SP4",
    "ResponseMessage": "SPI Preprocessing complete",
    "OrderIdentifier": "Your order identifier from the payload should be reflected here",
    "RedirectData": "<!DOCTYPE html><html><head></head><body>...</body></html>",
    "SpiToken": "SPI TOKEN will be here"
}
```

```
{
    "TransactionType": 1,
    "Approved": false,
    "TransactionIdentifier": "Your GUID from the payload should be reflected here",
    "TotalAmount": 1.00,
    "CurrencyCode": "840",
    "IsoResponseCode": "SP4",
    "ResponseMessage": "SPI Preprocessing complete",
    "OrderIdentifier": "Your order identifier from the payload should be reflected here",
    "RedirectData": "<!DOCTYPE html><html><head></head><body>...</body></html>",
    "SpiToken": "SPI TOKEN will be here"
}
```

```
<iframe srcdoc="{RedirectData}" frameborder="0" width="100%" height="500"></iframe>
```

```
<iframe srcdoc="{RedirectData}" frameborder="0" width="100%" height="500"></iframe>
```

```
{
  "TransactionType": 1,
  "Approved": false,
  "TransactionIdentifier": "Your TransactionIdentifier from the payload should be reflected here",
  "TotalAmount": 2.0,
  "CurrencyCode": "978",
  "IsoResponseCode": "HP0",
  "ResponseMessage": "HPP preprocessing complete",
  "OrderIdentifier": "Your order identifier from the payload should be reflected here",
  "SpiToken": "1gs2sfyhhi744o98f2uxmxd5w5jw7tbsflkth3rmvav520gqgto-iseenw5eb",
  "BillingAddress": {
    "FirstName": "John",
    "LastName": "Smith",
    "Line1": "17 Cherry Tree Lane",
    "City": "London",
    "PostalCode": "123456",
    "CountryCode": "",
    "EmailAddress": "",
    "PhoneNumber": "555-5555"
  }
}
```

```
{
  "TransactionType": 1,
  "Approved": false,
  "TransactionIdentifier": "Your TransactionIdentifier from the payload should be reflected here",
  "TotalAmount": 2.0,
  "CurrencyCode": "978",
  "IsoResponseCode": "HP0",
  "ResponseMessage": "HPP preprocessing complete",
  "OrderIdentifier": "Your order identifier from the payload should be reflected here",
  "SpiToken": "1gs2sfyhhi744o98f2uxmxd5w5jw7tbsflkth3rmvav520gqgto-iseenw5eb",
  "BillingAddress": {
    "FirstName": "John",
    "LastName": "Smith",
    "Line1": "17 Cherry Tree Lane",
    "City": "London",
    "PostalCode": "123456",
    "CountryCode": "",
    "EmailAddress": "",
    "PhoneNumber": "555-5555"
  }
}
```

```
<script>
window.onload = redirectParent;
function redirectParent() {
window.parent.location = './AuthenticationResult'; //Adjust the page location to your needs
}
</script>
```

```
<script>
window.onload = redirectParent;
function redirectParent() {
window.parent.location = './AuthenticationResult'; //Adjust the page location to your needs
}
</script>
```

```
"SPI_TOKEN"
```

```
"SPI_TOKEN"
```

```
{
    "TransactionType": 1,
    "Approved": true,
    "AuthorizationCode": "123456",
    "TransactionIdentifier": "Your TransactionIdentifier from the payload should be reflected here",
    "TotalAmount": 1.00,
    "CurrencyCode": "840",
    "RRN": "307522590956",
    "CardBrand": "Visa",
    "IsoResponseCode": "00",
    "ResponseMessage": "Transaction is approved",
    "PanToken": "1glhritqi5ttv5cslkx5awmljha8cjrntjjnawagki4czpg9qap",
    "OrderIdentifier": "Your order identifier from the payload should be reflected here"
}
```

```
{
    "TransactionType": 1,
    "Approved": true,
    "AuthorizationCode": "123456",
    "TransactionIdentifier": "Your TransactionIdentifier from the payload should be reflected here",
    "TotalAmount": 1.00,
    "CurrencyCode": "840",
    "RRN": "307522590956",
    "CardBrand": "Visa",
    "IsoResponseCode": "00",
    "ResponseMessage": "Transaction is approved",
    "PanToken": "1glhritqi5ttv5cslkx5awmljha8cjrntjjnawagki4czpg9qap",
    "OrderIdentifier": "Your order identifier from the payload should be reflected here"
}
```

### Tables

| Endpoint | Description | Type | Method | URL |
| --- | --- | --- | --- | --- |
| Alive | Gateway status | Non-financial | GET | <API Root>/api/alive |
| Auth | Performs an authorization securing funds for later capture. | Financial | POST | <API Root>/api/spi/auth |
| Sale | Performs an authorization with capture. | Financial | POST | <API Root>/api/spi/sale |
| RiskMgmt | Non-financial transaction. Used for 3DS authentication, to tokenize a card or Fraud Check. | Non-financial | POST | <API Root>/api/spi/riskmgmt |
| Payment | Payment Completion for
3DS pre-authenticated
sale or authorization
transactions. | Financial | POST | <API Root>/api/spi/payment |
| Capture | Captures a previously authorized transaction. | Financial | POST | <API Root>/api/capture |
| Refund | Refunds a previously authorized transaction | Financial | POST | <API Root>/api/refund |
| Void | Void an authorization. | Financial | POST | <API Root>/api/void |

| Step | Description |
| --- | --- |
| 1.1 | The merchant web server displays the finalized shopping cart to the cardholder. |
| 1.2 | The cardholder checks out. |
| 1.3 | The merchant sends an Auth, Sale, or RiskMgmt request to the Powertranz server, which includes ahosted
page set and name. The relevant cardholder and payment details will be collected on the hosted page. |
| 1.4 | Powertranz authenticates the request coming from the merchant, generates a SpiToken, and replies to the merchant server withRedirectData. An IsoResponseCode of SP4 is returned if the request passes basic validation. |
| 1.5 | The Redirect Data can be found within the response received from the Auth/Sale/RiskMgmt endpoint. The response received contains an HTML form accompanied by JavaScript code. This code is then injected into an iFrame  which resides within the cardholder's browser, to initiate the subsequent steps .The iFrame, functioning within the cardholder's browser, interacts with Powertranz and will display the hosted page (HPP).                                                                               The cardholder enters credit card details and billing information then submits them by pressing "Confirm Payment" |
| 1.6 | Powertranz processes the request and responds back  to the merchant server via the cardholder browser. Note that this is not a financial transaction but a confirmation that cardholder data was collected. Expected IsoResponseCode is HP0. |
| 1.7 | A payment completion is sent using the SpiToken and  Payment endpoint.The payment completion needs to be sent within 5 minutes. After 5 minutes, the SpiToken will be unavailable. The authorization request is then sent from the Powertranz server to the processor and to the issuing bank. |
| 1.8 | Powertranz returns the Auth/Sale payment response to the merchant server. |
| 1.9 | The merchant server then displays the final results to the cardholder browser. If the merchant originally called a Sale, the financial transaction is now complete, and then, following settlement (controlled by PowerTranz), the cardholder will be billed, and the merchant account will be credited. If the merchant called an Auth, there will be a hold on funds, but a Capture must be sent when the merchant is ready to finalize the transaction and bill the cardholder. |


---

## SPI-HPP-Fraud Check

**URL:** https://developer.powertranz.com/docs/spi-hpp-fraud-check  
**Path:** `/docs/spi-hpp-fraud-check`

Introduction
This document is intended as a resource for developers  to integrate Powertranz into a merchant's website . Tailored to technical audiences, this integration guide explains details about simplified 3DS integration method optimized for executing e-commerce transactions via HPP and Fraud Check support as an additional security layer.
E-Commerce with HPP support and Fraud Check
The Powertranz gateway can send financial requests (authorization, sale, refund, or void) to the payment networks for cardholder authorization. Powertranz Fraud Check service also, gives merchants the ability to assess potential risks before advancing with transaction authentication and authorization. Adding to this, Powertranz's advanced HPP technology presents a secure avenue to collect payment details, encapsulating a comprehensive and secure transaction experience.
A request is initiated using the Auth, Sale, or RiskMgmt API methods . You can add Fraud Check by setting "Fraudcheck" flag to true in the same request .Passing your HPP page details in the request, will signal Powertranz that you would like to proceed with hosted payment page technology to gather cardholder details.
Upon receiving the request, Powertranz will complete request validation, will orchestrate connection to Fraud Check service, facilitate displaying  HPP form and handle the required interactions with cardholder.
The Powertranz server, will notify the merchant with authentication result and merchant will then decide whether or not to proceed with the financial request.
Available endpoints
Endpoint
Description
Type
Method
URL
Alive
Gateway status
Non-financial
GET
<API Root>/api/alive
Auth
Performs an authorization securing funds for later capture.
Financial
POST
<API Root>/api/spi/auth
Sale
Performs an authorization with capture.
Financial
POST
<API Root>/api/spi/sale
RiskMgmt
Non-financial transaction. Used for 3DS authentication, to tokenize a card or Fraud Check.
Non-financial
POST
<API Root>/api/spi/riskmgmt
Payment
Payment Completion.
Financial
POST
<API Root>/api/spi/payment
Capture
Captures a previously authorized transaction.
Financial
POST
<API Root>/api/capture
Refund
Refunds a previously authorized transaction
Financial
POST
<API Root>/api/refund
Void
Void an authorization.
Financial
POST
<API Root>/api/void
In general, within the simplified  implementation, the merchant will make two calls to endpoints in the Powertranz API.
The first request (Auth, Sale, or RiskMgmt) will initiate the process and return an authorization SpiToken for subsequent requests.
If the first request is successful, subsequent requests can  be made to the "Payment", "Capture", "Void" and "Refund" endpoints to either cancel or complete the transaction as required.
A request with HPP and Fraud Check support is initiated by the merchant using "Auth/Sale/RiskMgmt" REST endpoints with
FraudCkeck
flags enabled and including
hosted page set and name
The "/Auth" or "/Sale" financial request endpoint is called when the merchant
intends
to perform an online financial request after fraud check. If the Payment completion is successful, an Auth requires a follow-up capture to be sent to complete the transaction. A sale will authorize and flag the transaction to be captured without an additional call.
"/RiskMgmt" non-financial request endpoint is called only when the merchant
intends
to perform fraud check only.
📘
Note !
The hosted page is created using the Powertranz merchant portal. Please contact our
support team
for details.
Transaction Flow
Step
Description
1.1
The merchant web server displays the finalized shopping cart to the cardholder.
1.2
The cardholder checks out.
1.3
The merchant sends an Auth, Sale, or RiskMgmt request to the Powertranz server with  FraudCheck flag enabled, and includes a
hosted  page set and name
where the relevant cardholder and payment details will be collected on the hosted page.
1.4
The Powertranz server, authenticates and validates the request coming from the merchant, generates a SpiToken, and replies to the merchant server with
RedirectData
and an IsoResponseCode of SP4. If the request does not pass basic validation an error response will be returned.
1.5
The RedirectData can be found within the response received from the Auth/Sale/RiskMgmt endpoint. The response received contains an HTML form accompanied by JavaScript code. This code is then injected into an iFrame  which resides within the cardholder's browser, to initiate the subsequent steps .The iFrame, functioning within the cardholder's browser ,displays the HPP form, facilitates fraud check, interacts with cardholder on each step.
1.6
Powertranz responds with FraudCheck results to the merchant server via the cardholder browser. Note that this is not a financial transaction and is the result of FraudCheck only.
1.7
Based on the response, the merchant determines if they want to proceed with payment completion. If the merchant chooses to proceed with the transaction, a payment completion is sent using the SpiToken and sending a Payment request. The payment completion needs to be sent within 5 minutes. After 5 minutes, the SpiToken will be unavailable. The authorization request is then sent from the Powertranz server to the processor and to the issuing bank.
1.8
Powertranz returns the Auth/Sale payment response to the merchant server.
1.9
The merchant server then displays the final results to the cardholder browser. If the merchant originally called a Sale, the financial transaction is now complete, and then, following settlement (not controlled by Powertranz), the cardholder will be billed, and the merchant account will be credited. If the merchant called an Auth, there will be a hold on funds, but a Capture must be sent when the merchant is ready to finalize the transaction and bill the cardholder.
General SPI Flow
Example
You can use a tool like Postman to call the endpoint with the body you created.
📘
Requirements
Make sure to include the
required headers
.
Here is an example of the body that you might use:
If using postman, the variable "{{$guid}}" generates a unique GUID.
JSON
{
"TransactionIdentifier": "{{$guid}}",//GUID needs to be unique example:40511888-ad35-4bba-8dcb-214f493e185c
"TotalAmount": 1,
"CurrencyCode": "840", //Numeric currency code (ISO 4217). 840 = USD
"fraudCheck":true,
"OrderIdentifier": "INT-{{$guid}}-Orc",
"AddressMatch": false,
"ExtendedData": {
"HostedPage": {
"PageSet": "YourPageSet",
"PageName": "YourPageName"
},
"MerchantResponseUrl": "{{MERCHANT_URL}}" //Please use a valid URL. PowerTranz's servers will send
//a response to the merchant response url. It's a callback URL.
}
}
📘
Important!
Pages created in Powertranz Merchant Portal
MUST
contain the ‘PTZ/’ prefix in the
Page Set
request. If this prefix is missing, the transaction will fail, and the Hosted Payment Page will not be loaded correctly.
If the request is successful, it should produce a similar response to this one:
Response
{
"TransactionType": 1,
"Approved": false,
"TransactionIdentifier": "Your GUID from the payload should be reflected here",
"TotalAmount": 1.00,
"CurrencyCode": "840",
"IsoResponseCode": "SP4",
"ResponseMessage": "SPI Preprocessing complete",
"OrderIdentifier": "Your order identifier from the payload should be reflected here",
"RedirectData": "<!DOCTYPE html><html><head></head><body>...</body></html>",
"SpiToken": "SPI TOKEN will be here"
}
The IsoResponseCode SP4, as referenced
here
, lets us know that the SPI Preprocessing was completed. The response generated from the /Auth endpoint will include "RedirectData" and a  "SpiToken" that you will need for subsequent requests.
📘
Note !
It's important to note that the "SpiToken" lives for 5 minutes
Presenting the cardholder with the RedirectData
As step 1.4 (image above) indicated, we must take the RedirectData from the response and present it to the cardholder browser (CHB) inside an iFrame.
We can achieve this by rendering in the cardholder browser the following HTML code.
HTML
<iframe srcdoc="{RedirectData}" frameborder="0" width="100%" height="500"></iframe>
Once the RedirectData has been bound to the Iframe, the process will continue in the context of the Iframe.
The HPP form will appear in the iFrame, and the cardholder will enter credit card details and billing information.
Once the cardholder enters the required information and confirms payment, the iFrame context will post details to PowerTranz.
FraudCheck request is submitted from  the cardholder browser (iFrame) to Fraud Service and response is redirected to Powertranz
Powertranz processes it and the response will be sent to the "MerchantResponseUrl" posted originally in spi/Auth payload. the response looks like below
JSON
{
"TransactionType": 1,
"Approved": false,
"TransactionIdentifier": "Your Transaction ID",
"TotalAmount": 1.00,
"CurrencyCode": "840",
"CardBrand": "Visa",
"FraudCheck": {
"FcProvider": "Kount",
"ResponseCode": "FC0",
"FcResponseCode": "A",
"FcScore": "32",
"FcDetails": {
"ErrorCode": "0",
"Version": "0695",
"Mode": "Q",
"TransactionId": "K8Y00CCN4WVM",
"MerchantId": "240000",
"SessionId": "caa50ab3905a4e46b01778b39052afde",
"OrderNumber": "STF-638283070831597224 (SPI-K-3D",
"Auto": "A",
"Score": "32",
"Geox": "US",
"Brand": "VISA",
"Velo": "0",
"Vmax": "0",
"Network": "A",
"Kaptcha": "Y",
"Proxy": "N",
"Emails": "1",
"HttpCountry": "US",
"TimeZone": "180",
"Cards": "1",
"PcRemote": "N",
"Devices": "1",
"DeviceLayers": "2D5332442A..23EA1C3E4B.88292C253E.174472D91F",
"MobileForwarder": "N",
"VoiceDevice": "N",
"LocalTime": "2023-08-22 13:18",
"FingerPrint": "9F7454A9D7E14EFAB1C66BEAAB0E278D",
"Flash": "N",
"Language": "EN",
"Country": "BM",
"Cookies": "Y",
"MobileDevice": "N",
"Site": "DEFAULT",
"IPAddress": "192.172.239.242",
"IPAddressLatitude": "32.3201",
"IPAddressLongitude": "-64.7376",
"IPAddressCountry": "BM",
"IPAddressRegion": "Hamilton",
"IPAddressCity": "Hamilton",
"IPAddressOrganization": "Communications Ltd",
"DateDeviceFirstSeen": "2023-08-22",
"UserAgentString": "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/112.0.0.0 Safari/537.36",
"DeviceScreenResolution": "1080x1920",
"OS": "Windows 10"
},
"FcTransId": "K8Y00CCN4WVM"
}
},
"PanToken": "87a2c47ikbw9qqv4pda7syb5rgl1qaxnlec2s1w2ag6rmx02r",
"ExternalIdentifier": "V - Kount FC 3DS",
"OrderIdentifier": "Your Order ID",
"SpiToken": "1b24q6x9u2by90vxsohpz6r93t51esecyyakgslzbc388r1nzl-iseenw5eb"
}
At this stage, we are done with the cardholder browser and are currently located at point 1.6 from the integration flow.
We must now remove the iFrame as its lifespan is intended to be very short-lived and transparent to the cardholder browser.
Please note, iFrames, for security reasons, block multiple things, such as session cookies, etc... So it is essential to include a redirect to exit the iFrame.
For example, the following code would exit out of the "MerchantResponseUrl" in the iFrame to your final result page.
MerchantResponseUrl.html
<script>
window.onload = redirectParent;
function redirectParent() {
window.parent.location = './AuthenticationResult'; //Adjust the page location to your needs
}
</script>
What's next?
If we take a look at the response , it contains FcResponseCode as "A" (Approved) .We can interpret this response as successful Fraud check and 3DS authentication result .
To complete the payment portion of the transaction, merchants should call "/payment" and pass the SpiToken in an HTTP Post request. PowerTranz will send the transaction to the relevant payment network and reply to the merchant.
📘
The payment completion request does not require PowerTranz-PowerTranzId and PowerTranz-PowerTranzPassword values in the header
📘
The payment completion request will be declined by default if the FCResponseCode is D (Declined). Consequently, there is no need to initiate the payment completion if the Fraud Check service is unsuccessful.
For this request, the payload is just the SPI Token surrounded by quotes.
JSON
"SPI_TOKEN"
If successful, the response will look like this:
/Payment Response
{
"TransactionType": 1,
"Approved": true,
"AuthorizationCode": "123456",
"TransactionIdentifier": "Your TransactionIdentifier from the payload should be reflected here",
"TotalAmount": 1.00,
"CurrencyCode": "840",
"RRN": "307522590956",
"CardBrand": "Visa",
"IsoResponseCode": "00",
"ResponseMessage": "Transaction is approved",
"PanToken": "1glhritqittv5cslkx5awmljha8cjrntjjnawagki4czpg9qap",
"OrderIdentifier": "Your order identifier from the payload should be reflected here"
}
Above response has approved flag  as true and the IsoResponseCode  is "00"  . We can interpret this response as an approved authorization.
💬 We're here to help!
If you get stuck,
shoot us an email
.

### Code Examples

```
{
    "TransactionIdentifier": "{{$guid}}",//GUID needs to be unique example:40511888-ad35-4bba-8dcb-214f493e185c
    "TotalAmount": 1,
    "CurrencyCode": "840", //Numeric currency code (ISO 4217). 840 = USD 
  	"fraudCheck":true,
    "OrderIdentifier": "INT-{{$guid}}-Orc",
    "AddressMatch": false,
    "ExtendedData": {
        
      "HostedPage": {
            "PageSet": "YourPageSet",
            "PageName": "YourPageName"
        },
        "MerchantResponseUrl": "{{MERCHANT_URL}}" //Please use a valid URL. PowerTranz's servers will send 
        //a response to the merchant response url. It's a callback URL.
    }
}
```

```
{
    "TransactionIdentifier": "{{$guid}}",//GUID needs to be unique example:40511888-ad35-4bba-8dcb-214f493e185c
    "TotalAmount": 1,
    "CurrencyCode": "840", //Numeric currency code (ISO 4217). 840 = USD 
  	"fraudCheck":true,
    "OrderIdentifier": "INT-{{$guid}}-Orc",
    "AddressMatch": false,
    "ExtendedData": {
        
      "HostedPage": {
            "PageSet": "YourPageSet",
            "PageName": "YourPageName"
        },
        "MerchantResponseUrl": "{{MERCHANT_URL}}" //Please use a valid URL. PowerTranz's servers will send 
        //a response to the merchant response url. It's a callback URL.
    }
}
```

```
{
    "TransactionType": 1,
    "Approved": false,
    "TransactionIdentifier": "Your GUID from the payload should be reflected here",
    "TotalAmount": 1.00,
    "CurrencyCode": "840",
    "IsoResponseCode": "SP4",
    "ResponseMessage": "SPI Preprocessing complete",
    "OrderIdentifier": "Your order identifier from the payload should be reflected here",
    "RedirectData": "<!DOCTYPE html><html><head></head><body>...</body></html>",
    "SpiToken": "SPI TOKEN will be here"
}
```

```
{
    "TransactionType": 1,
    "Approved": false,
    "TransactionIdentifier": "Your GUID from the payload should be reflected here",
    "TotalAmount": 1.00,
    "CurrencyCode": "840",
    "IsoResponseCode": "SP4",
    "ResponseMessage": "SPI Preprocessing complete",
    "OrderIdentifier": "Your order identifier from the payload should be reflected here",
    "RedirectData": "<!DOCTYPE html><html><head></head><body>...</body></html>",
    "SpiToken": "SPI TOKEN will be here"
}
```

```
<iframe srcdoc="{RedirectData}" frameborder="0" width="100%" height="500"></iframe>
```

```
<iframe srcdoc="{RedirectData}" frameborder="0" width="100%" height="500"></iframe>
```

```
{
  "TransactionType": 1,
  "Approved": false,
  "TransactionIdentifier": "Your Transaction ID",
  "TotalAmount": 1.00,
  "CurrencyCode": "840",
  "CardBrand": "Visa",
      "FraudCheck": {
      "FcProvider": "Kount",
      "ResponseCode": "FC0",
      "FcResponseCode": "A",
      "FcScore": "32",
      "FcDetails": {
        "ErrorCode": "0",
        "Version": "0695",
        "Mode": "Q",
        "TransactionId": "K8Y00CCN4WVM",
        "MerchantId": "240000",
        "SessionId": "caa50ab3905a4e46b01778b39052afde",
        "OrderNumber": "STF-638283070831597224 (SPI-K-3D",
        "Auto": "A",
        "Score": "32",
        "Geox": "US",
        "Brand": "VISA",
        "Velo": "0",
        "Vmax": "0",
        "Network": "A",
        "Kaptcha": "Y",
        "Proxy": "N",
        "Emails": "1",
        "HttpCountry": "US",
        "TimeZone": "180",
        "Cards": "1",
        "PcRemote": "N",
        "Devices": "1",
        "DeviceLayers": "2D5332442A..23EA1C3E4B.88292C253E.174472D91F",
        "MobileForwarder": "N",
        "VoiceDevice": "N",
        "LocalTime": "2023-08-22 13:18",
        "FingerPrint": "9F7454A9D7E14EFAB1C66BEAAB0E278D",
        "Flash": "N",
        "Language": "EN",
        "Country": "BM",
        "Cookies": "Y",
        "MobileDevice": "N",
        "Site": "DEFAULT",
        "IPAddress": "192.172.239.242",
        "IPAddressLatitude": "32.3201",
        "IPAddressLongitude": "-64.7376",
        "IPAddressCountry": "BM",
        "IPAddressRegion": "Hamilton",
        "IPAddressCity": "Hamilton",
        "IPAddressOrganization": "Communications Ltd",
        "DateDeviceFirstSeen": "2023-08-22",
        "UserAgentString": "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/112.0.0.0 Safari/537.36",
        "DeviceScreenResolution": "1080x1920",
        "OS": "Windows 10"
      },
      "FcTransId": "K8Y00CCN4WVM"
    }
  },
  "PanToken": "87a2c47ikbw9qqv4pda7syb5rgl1qaxnlec2s1w2ag6rmx02r",
  "ExternalIdentifier": "V - Kount FC 3DS",
  "OrderIdentifier": "Your Order ID",
  "SpiToken": "1b24q6x9u2by90vxsohpz6r93t51esecyyakgslzbc388r1nzl-iseenw5eb"
}
```

```
{
  "TransactionType": 1,
  "Approved": false,
  "TransactionIdentifier": "Your Transaction ID",
  "TotalAmount": 1.00,
  "CurrencyCode": "840",
  "CardBrand": "Visa",
      "FraudCheck": {
      "FcProvider": "Kount",
      "ResponseCode": "FC0",
      "FcResponseCode": "A",
      "FcScore": "32",
      "FcDetails": {
        "ErrorCode": "0",
        "Version": "0695",
        "Mode": "Q",
        "TransactionId": "K8Y00CCN4WVM",
        "MerchantId": "240000",
        "SessionId": "caa50ab3905a4e46b01778b39052afde",
        "OrderNumber": "STF-638283070831597224 (SPI-K-3D",
        "Auto": "A",
        "Score": "32",
        "Geox": "US",
        "Brand": "VISA",
        "Velo": "0",
        "Vmax": "0",
        "Network": "A",
        "Kaptcha": "Y",
        "Proxy": "N",
        "Emails": "1",
        "HttpCountry": "US",
        "TimeZone": "180",
        "Cards": "1",
        "PcRemote": "N",
        "Devices": "1",
        "DeviceLayers": "2D5332442A..23EA1C3E4B.88292C253E.174472D91F",
        "MobileForwarder": "N",
        "VoiceDevice": "N",
        "LocalTime": "2023-08-22 13:18",
        "FingerPrint": "9F7454A9D7E14EFAB1C66BEAAB0E278D",
        "Flash": "N",
        "Language": "EN",
        "Country": "BM",
        "Cookies": "Y",
        "MobileDevice": "N",
        "Site": "DEFAULT",
        "IPAddress": "192.172.239.242",
        "IPAddressLatitude": "32.3201",
        "IPAddressLongitude": "-64.7376",
        "IPAddressCountry": "BM",
        "IPAddressRegion": "Hamilton",
        "IPAddressCity": "Hamilton",
        "IPAddressOrganization": "Communications Ltd",
        "DateDeviceFirstSeen": "2023-08-22",
        "UserAgentString": "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/112.0.0.0 Safari/537.36",
        "DeviceScreenResolution": "1080x1920",
        "OS": "Windows 10"
      },
      "FcTransId": "K8Y00CCN4WVM"
    }
  },
  "PanToken": "87a2c47ikbw9qqv4pda7syb5rgl1qaxnlec2s1w2ag6rmx02r",
  "ExternalIdentifier": "V - Kount FC 3DS",
  "OrderIdentifier": "Your Order ID",
  "SpiToken": "1b24q6x9u2by90vxsohpz6r93t51esecyyakgslzbc388r1nzl-iseenw5eb"
}
```

```
<script>
window.onload = redirectParent;
function redirectParent() {
window.parent.location = './AuthenticationResult'; //Adjust the page location to your needs
}
</script>
```

```
<script>
window.onload = redirectParent;
function redirectParent() {
window.parent.location = './AuthenticationResult'; //Adjust the page location to your needs
}
</script>
```

```
"SPI_TOKEN"
```

```
"SPI_TOKEN"
```

```
{
    "TransactionType": 1,
    "Approved": true,
    "AuthorizationCode": "123456",
    "TransactionIdentifier": "Your TransactionIdentifier from the payload should be reflected here",
    "TotalAmount": 1.00,
    "CurrencyCode": "840",
    "RRN": "307522590956",
    "CardBrand": "Visa",
    "IsoResponseCode": "00",
    "ResponseMessage": "Transaction is approved",
    "PanToken": "1glhritqittv5cslkx5awmljha8cjrntjjnawagki4czpg9qap",
    "OrderIdentifier": "Your order identifier from the payload should be reflected here"
}
```

```
{
    "TransactionType": 1,
    "Approved": true,
    "AuthorizationCode": "123456",
    "TransactionIdentifier": "Your TransactionIdentifier from the payload should be reflected here",
    "TotalAmount": 1.00,
    "CurrencyCode": "840",
    "RRN": "307522590956",
    "CardBrand": "Visa",
    "IsoResponseCode": "00",
    "ResponseMessage": "Transaction is approved",
    "PanToken": "1glhritqittv5cslkx5awmljha8cjrntjjnawagki4czpg9qap",
    "OrderIdentifier": "Your order identifier from the payload should be reflected here"
}
```

### Tables

| Endpoint | Description | Type | Method | URL |
| --- | --- | --- | --- | --- |
| Alive | Gateway status | Non-financial | GET | <API Root>/api/alive |
| Auth | Performs an authorization securing funds for later capture. | Financial | POST | <API Root>/api/spi/auth |
| Sale | Performs an authorization with capture. | Financial | POST | <API Root>/api/spi/sale |
| RiskMgmt | Non-financial transaction. Used for 3DS authentication, to tokenize a card or Fraud Check. | Non-financial | POST | <API Root>/api/spi/riskmgmt |
| Payment | Payment Completion. | Financial | POST | <API Root>/api/spi/payment |
| Capture | Captures a previously authorized transaction. | Financial | POST | <API Root>/api/capture |
| Refund | Refunds a previously authorized transaction | Financial | POST | <API Root>/api/refund |
| Void | Void an authorization. | Financial | POST | <API Root>/api/void |

| Step | Description |
| --- | --- |
| 1.1 | The merchant web server displays the finalized shopping cart to the cardholder. |
| 1.2 | The cardholder checks out. |
| 1.3 | The merchant sends an Auth, Sale, or RiskMgmt request to the Powertranz server with  FraudCheck flag enabled, and includes ahosted  page set and namewhere the relevant cardholder and payment details will be collected on the hosted page. |
| 1.4 | The Powertranz server, authenticates and validates the request coming from the merchant, generates a SpiToken, and replies to the merchant server withRedirectDataand an IsoResponseCode of SP4. If the request does not pass basic validation an error response will be returned. |
| 1.5 | The RedirectData can be found within the response received from the Auth/Sale/RiskMgmt endpoint. The response received contains an HTML form accompanied by JavaScript code. This code is then injected into an iFrame  which resides within the cardholder's browser, to initiate the subsequent steps .The iFrame, functioning within the cardholder's browser ,displays the HPP form, facilitates fraud check, interacts with cardholder on each step. |
| 1.6 | Powertranz responds with FraudCheck results to the merchant server via the cardholder browser. Note that this is not a financial transaction and is the result of FraudCheck only. |
| 1.7 | Based on the response, the merchant determines if they want to proceed with payment completion. If the merchant chooses to proceed with the transaction, a payment completion is sent using the SpiToken and sending a Payment request. The payment completion needs to be sent within 5 minutes. After 5 minutes, the SpiToken will be unavailable. The authorization request is then sent from the Powertranz server to the processor and to the issuing bank. |
| 1.8 | Powertranz returns the Auth/Sale payment response to the merchant server. |
| 1.9 | The merchant server then displays the final results to the cardholder browser. If the merchant originally called a Sale, the financial transaction is now complete, and then, following settlement (not controlled by Powertranz), the cardholder will be billed, and the merchant account will be credited. If the merchant called an Auth, there will be a hold on funds, but a Capture must be sent when the merchant is ready to finalize the transaction and bill the cardholder. |


---

## SPI-3DS

**URL:** https://developer.powertranz.com/docs/spi-integration-1  
**Path:** `/docs/spi-integration-1`

Introduction
This document is intended as a resource for developers seeking to integrate Powertranz payment processing functionalities into a merchant's website infrastructure. Tailored to technical audiences, this integration guide delves into the intricacies of a simplified 3DS integration method optimized for executing 3DS e-commerce transactions.
E-Commerce with 3D-Secure
The Powertranz gateway supports EMV 3D-Secure versions 2.x for cardholder authentication and sends financial requests (authorization, sale, refund, or void) to the payment networks for cardholder authorization.
A 3D-Secure Request is initiated using the Auth, Sale, or RiskMgmt API methods with the 3D-Secure flag enabled. PowerTranz will query the supported version of 3D-Secure based on the provided card number and the issuing bank's capabilities. The simplified 3DS integration method will handle the required interactions for a 3DS 2.0 authentication which may follow a Frictionless flow (with/without device fingerprinting) or Challenge Flow (with/without device fingerprinting). If 3DS 2.0 is not supported by the card, the transaction can be processed without authentication.
To complete a 3D secure authenticated financial request, there will be an authentication request followed by a payment completion depending on the authentication result. The 3D-Secure authentication request is processed transparently by the Powertranz server and will notify the merchant with the result. The merchant will then decide whether or not to proceed with the financial request.
📘
Note !
For
3DS it is required
that the following fields be sent for all 3DS authentication requests:
“CardholderName”
and
“EmailAddress”
and/or
“PhoneNumber”
(one of the two as a minimum)
Available endpoints
Endpoint
Description
Type
Method
URL
Alive
Gateway status
Non-financial
GET
<API Root>/api/alive
Auth
Performs an authorization securing funds for later capture.
Financial
POST
<API Root>/api/spi/auth
Sale
Performs an authorization with capture.
Financial
POST
<API Root>/api/spi/sale
RiskMgmt
Non-financial transaction. Used for 3DS authentication only or to tokenize a card.
Non-financial
POST
<API Root>/api/spi/riskmgmt
Payment
Payment Completion for
3DS pre-authenticated
sale or authorization
transactions.
Financial
POST
<API Root>/api/spi/payment
Capture
Captures a previously authorized transaction.
Financial
POST
<API Root>/api/capture
Refund
Refunds a previously authorized transaction
Financial
POST
<API Root>/api/refund
Void
Voids an authorization.
Financial
POST
<API Root>/api/void
In general, within the simplified 3DS implementation, the merchant will make two calls to endpoints in the PowerTranz API.
The first request (Auth, Sale, or RiskMgmt) will initiate the authentication process and return an authorization SpiToken for subsequent requests.
If the first request is successful, subsequent requests can  be made to the "Payment", "Capture", "Void" and "Refund" endpoints to either cancel or complete the transaction as required.
A 3D-Secure authentication request is initiated by the merchant using "Auth/Sale/RiskMgmt" REST endpoints with the
3DS flag
enabled.
The "/Auth" or "/Sale" financial request endpoint is called when the merchant
intends
to perform an online financial request after 3DS Authentication. If the Payment completion is successful, an Auth requires a follow-up capture to be sent to complete the transaction. A sale will authorize and flag the transaction to be captured without an additional call.
."/RiskMgmt" non-financial request endpoint is called only when the merchant
intends
to authenticate the cardholder (3DS2 Authentication only). In this case, authentication values returned from payment network, can be used to send financial requests using other endpoints.
Transaction Flow
Step
Description
1.1
The merchant web server displays the finalized shopping cart to the cardholder.
1.2
The cardholder checks out.
1.3
The merchant collects the cardholder payment information and sends an Auth, Sale, or RiskMgmt request (that includes the relevant cardholder and payment details) with the 3DS flag enabled.
1.4
The Powertranz server authenticates the request coming from the merchant, generates a SpiToken, and replies to the merchant server with
RedirectData
and an IsoResponseCode of SP4.  If the request does not pass basic validation an error response will be returned.
1.5
The RedirectData can be found within the response received from the Auth/Sale/RiskMgmt endpoint. The response received contains an HTML form accompanied by JavaScript code. This code is then injected into an iFrame  which resides within the cardholder's browser, to initiate the subsequent steps .The iFrame, functioning within the cardholder's browser, interacts with PowerTranz and the appropriate 3DS servers, depending on the specific type of 3DS authentication that is necessary. Throughout this process, there are two potential scenarios: a fully "Frictionless" flow or the presentation of a challenge window (known as the Challenge flow) to the cardholder. Once the process is successfully completed, the iFrame is redirected to the MerchantResponseUrl, effectively restoring control of the flow to the Merchant application. For a practical example and code implementation, please consult the
Recipe Section
.
1.6
Powertranz responds with the 3DS authentication result to the merchant server via the cardholder browser. Note that this is not a financial transaction and is the result of the 3DS authentication only. If the card does not support 3DS authentication an isoResponseCode of SP1 will be returned .
1.7
Based on the response, the merchant determines if they want to proceed with payment completion. If the merchant chooses to proceed with the transaction, a payment completion is sent using the SpiToken and sending a Payment request. The payment completion needs to be sent within 5 minutes. After 5 minutes, the SpiToken will be unavailable. The authorization request is then sent from the PowerTranz server to the processor and to the issuing bank.
1.8
Powertranz returns the Auth/Sale payment response to the merchant server.
1.9
The merchant server then displays the final results to the cardholder browser. If the merchant originally called a Sale, the financial transaction is now complete, and then, following settlement (not controlled by PowerTranz), the cardholder will be billed, and the merchant account will be credited. If the merchant called an Auth, there will be a hold on funds, but a Capture must be sent when the merchant is ready to finalize the transaction and bill the cardholder.
General SPI Flow
Example
You can use a tool like Postman to call the endpoint with the body you created.
📘
Note !
Make sure to include the
required headers
.
Here is an example of the body that you might use:
If using postman, the variable "{{$guid}}" generates a unique GUID.
JSON
{
"TransactionIdentifier": "{{$guid}}",//GUID needs to be unique example:40511888-ad35-4bba-8dcb-214f493e185c
"TotalAmount": 1,
"CurrencyCode": "840", //Numeric currency code (ISO 4217). 840 = USD
"ThreeDSecure": true,
"Source": {
"CardPan": "4012000000020006", //Test card
"CardCvv": "323",
"CardExpiration": "2310",
"CardholderName": "John Doe"
},
"OrderIdentifier": "INT-{{$guid}}-Orc",
"AddressMatch": false,
"ExtendedData": {
"ThreeDSecure": {
"ChallengeWindowSize": 4,
"ChallengeIndicator": "01"
},
"MerchantResponseUrl": "{{MERCHANT_URL}}" //Please use a valid URL. PowerTranz's servers will send a
//response to the merchant response url. It's a callback URL.
}
}
If the request is successfully validated, it should produce a similar response to this one:
Response
{
"TransactionType": 1,
"Approved": false,
"TransactionIdentifier": "Your GUID from the payload should be reflected here",
"TotalAmount": 1.00,
"CurrencyCode": "840",
"IsoResponseCode": "SP4",
"ResponseMessage": "SPI Preprocessing complete",
"OrderIdentifier": "Your order identifier from the payload should be reflected here",
"RedirectData": "<!DOCTYPE html><html><head></head><body>...</body></html>",
"SpiToken": "SPI TOKEN will be here"
}
The IsoResponseCode SP4, as referenced
here
, lets you know that the SPI Preprocessing was completed. The response generated from the /Auth endpoint will include "RedirectData" and a  "SpiToken" that you will need for subsequent requests.
📘
Note !
It's important to note that the "SpiToken" lives for 5 minutes
Presenting the cardholder with the RedirectData
As step 1.4 (image above) indicated, we must take the RedirectData from the response and present it to the cardholder browser (CHB) inside an iFrame.
We can achieve this by rendering in the cardholder browser the following HTML code.
HTML
<iframe srcdoc="{RedirectData}" frameborder="0" width="100%" height="500"></iframe>
Once the RedirectData has been bound to the Iframe, the process will continue in the context of the Iframe.
The Card Holder may then be challenged (Challenge flow) to add further authentication; at this point, a form will appear in the iFrame, and the Card Holder will enter additional information.
For instance, let's consider the following challenge generated by the test card. In order to proceed, you will need to input the password "3ds2" (without the quotation marks).
When the cardholder completes the challenge, PowerTranz processes it and the response will be sent to the "MerchantResponseUrl" posted originally in spi/Auth payload. the response looks like below
JSON
{
"TransactionType": 1,
"Approved": false,
"TransactionIdentifier": "Your TransactionIdentifier from the payload should be reflected here",
"TotalAmount": 1.00,
"CurrencyCode": "840",
"CardBrand": "Visa",
"IsoResponseCode": "3D0",
"ResponseMessage": "3DS complete",
"RiskManagement": {
"ThreeDSecure": {
"Eci": "05",
"Xid": "dd56a939-08fa-4d18-bd57-64d8094a5606",
"Cavv": "AJkBCQIGiIYplVGQaQaIAAAAAAA=",
"AuthenticationStatus": "Y",
"ProtocolVersion": "2.1.0",
"FingerprintIndicator": "U",
"DsTransId": "838c2d2b-4def-415a-9046-de899b25bb4f",
"ResponseCode": "3D0",
"CardholderInfo": "Additional authentication is needed for this transaction,
'please contact(Issuer Name) at xxx - xxx - xxx'."
//this message needs to be displayed to the cardholder if received
}
},
"PanToken": "1glhritqittv5cslkx5awmljha8cjrntjjnawagki4czpg9qap",
"OrderIdentifier": "Your order identifier from the payload should be reflected here",
"SpiToken": "SPI TOKEN will be here"
}
📘
Note !
If no additional Card Holder input is required (Frictionless flow), the iFrame context will post the Authentication result directly to the Merchant Response URL.
At this stage, we are done with the cardholder browser and are currently located at point 1.6 from the integration flow.
We must now remove the iFrame as its lifespan is intended to be very short-lived and transparent to the cardholder browser.
Please note, iFrames, for security reasons, block multiple things, such as session cookies, etc... So it is essential to include a redirect to exit the iFrame.
For example, the following code would exit out of the "MerchantResponseUrl" in the iFrame to your final result page.
MerchantResponseUrl.html
<script>
window.onload = redirectParent;
function redirectParent() {
window.parent.location = './AuthenticationResult'; //Adjust the page location to your needs
}
</script>
What's next?
If we take a look at the response , it contains an IsoResponseCode of "3D0" ( 3DS authentication completed) , an  AuthenticationStatus of "Y" (Authenticated)  an ECI value of value "05" and a Cavv value . We can interpret this response as successful 3DS authentication . Check the Response and Status Code section for other successful authentication values.
To complete the payment portion of the transaction, merchants should call "/payment" and pass the SpiToken in an HTTP Post request. PowerTranz will send the transaction to the relevant payment network and reply to the merchant.
📘
The payment completion request does not require PowerTranz-PowerTranzId and PowerTranz-PowerTranzPassword values in the header.
📘
The payment completion request will be declined by default if the 3DS authentication is unsuccessful. Consequently, there is no need to initiate the payment completion if the 3DS authentication is unsuccessful.
For this request, the payload is just the SPI Token surrounded by quotes.
JSON
"SPI_TOKEN"
If successful, the response will look like this:
JSON
{
"TransactionType": 1,
"Approved": true,
"AuthorizationCode": "123456",
"TransactionIdentifier": "Your TransactionIdentifier from the payload should be reflected here",
"TotalAmount": 1.00,
"CurrencyCode": "840",
"RRN": "307522590956",
"CardBrand": "Visa",
"IsoResponseCode": "00",
"ResponseMessage": "Transaction is approved",
"PanToken": "1glhritqittv5cslkx5awmljha8cjrntjjnawagki4czpg9qap",
"OrderIdentifier": "Your order identifier from the payload should be reflected here"
}
The above response has approved flag  as true and the IsoResponseCode  is "00"  . We can interpret this response as an approved authorization.
💬 We're here to help!
If you get stuck,
shoot us an email
.

### Code Examples

```
{
    "TransactionIdentifier": "{{$guid}}",//GUID needs to be unique example:40511888-ad35-4bba-8dcb-214f493e185c
    "TotalAmount": 1,
    "CurrencyCode": "840", //Numeric currency code (ISO 4217). 840 = USD 
    "ThreeDSecure": true,
    "Source": {
        "CardPan": "4012000000020006", //Test card
        "CardCvv": "323",
        "CardExpiration": "2310",
        "CardholderName": "John Doe"
    },
    "OrderIdentifier": "INT-{{$guid}}-Orc",
    "AddressMatch": false,
    "ExtendedData": {
        "ThreeDSecure": {
            "ChallengeWindowSize": 4,
            "ChallengeIndicator": "01"
        },
        "MerchantResponseUrl": "{{MERCHANT_URL}}" //Please use a valid URL. PowerTranz's servers will send a 
         //response to the merchant response url. It's a callback URL.
    }
}
```

```
{
    "TransactionIdentifier": "{{$guid}}",//GUID needs to be unique example:40511888-ad35-4bba-8dcb-214f493e185c
    "TotalAmount": 1,
    "CurrencyCode": "840", //Numeric currency code (ISO 4217). 840 = USD 
    "ThreeDSecure": true,
    "Source": {
        "CardPan": "4012000000020006", //Test card
        "CardCvv": "323",
        "CardExpiration": "2310",
        "CardholderName": "John Doe"
    },
    "OrderIdentifier": "INT-{{$guid}}-Orc",
    "AddressMatch": false,
    "ExtendedData": {
        "ThreeDSecure": {
            "ChallengeWindowSize": 4,
            "ChallengeIndicator": "01"
        },
        "MerchantResponseUrl": "{{MERCHANT_URL}}" //Please use a valid URL. PowerTranz's servers will send a 
         //response to the merchant response url. It's a callback URL.
    }
}
```

```
{
    "TransactionType": 1,
    "Approved": false,
    "TransactionIdentifier": "Your GUID from the payload should be reflected here",
    "TotalAmount": 1.00,
    "CurrencyCode": "840",
    "IsoResponseCode": "SP4",
    "ResponseMessage": "SPI Preprocessing complete",
    "OrderIdentifier": "Your order identifier from the payload should be reflected here",
    "RedirectData": "<!DOCTYPE html><html><head></head><body>...</body></html>",
    "SpiToken": "SPI TOKEN will be here"
}
```

```
{
    "TransactionType": 1,
    "Approved": false,
    "TransactionIdentifier": "Your GUID from the payload should be reflected here",
    "TotalAmount": 1.00,
    "CurrencyCode": "840",
    "IsoResponseCode": "SP4",
    "ResponseMessage": "SPI Preprocessing complete",
    "OrderIdentifier": "Your order identifier from the payload should be reflected here",
    "RedirectData": "<!DOCTYPE html><html><head></head><body>...</body></html>",
    "SpiToken": "SPI TOKEN will be here"
}
```

```
<iframe srcdoc="{RedirectData}" frameborder="0" width="100%" height="500"></iframe>
```

```
<iframe srcdoc="{RedirectData}" frameborder="0" width="100%" height="500"></iframe>
```

```
{
    "TransactionType": 1,
    "Approved": false,
    "TransactionIdentifier": "Your TransactionIdentifier from the payload should be reflected here",
    "TotalAmount": 1.00,
    "CurrencyCode": "840",
    "CardBrand": "Visa",
    "IsoResponseCode": "3D0",
    "ResponseMessage": "3DS complete",
    "RiskManagement": {
        "ThreeDSecure": {
            "Eci": "05",
            "Xid": "dd56a939-08fa-4d18-bd57-64d8094a5606",
            "Cavv": "AJkBCQIGiIYplVGQaQaIAAAAAAA=",
            "AuthenticationStatus": "Y",
            "ProtocolVersion": "2.1.0",
            "FingerprintIndicator": "U",
            "DsTransId": "838c2d2b-4def-415a-9046-de899b25bb4f",
            "ResponseCode": "3D0",
            "CardholderInfo": "Additional authentication is needed for this transaction, 
             'please contact(Issuer Name) at xxx - xxx - xxx'." 
              //this message needs to be displayed to the cardholder if received
        }
    },
    "PanToken": "1glhritqittv5cslkx5awmljha8cjrntjjnawagki4czpg9qap",
    "OrderIdentifier": "Your order identifier from the payload should be reflected here",
    "SpiToken": "SPI TOKEN will be here"
}
```

```
{
    "TransactionType": 1,
    "Approved": false,
    "TransactionIdentifier": "Your TransactionIdentifier from the payload should be reflected here",
    "TotalAmount": 1.00,
    "CurrencyCode": "840",
    "CardBrand": "Visa",
    "IsoResponseCode": "3D0",
    "ResponseMessage": "3DS complete",
    "RiskManagement": {
        "ThreeDSecure": {
            "Eci": "05",
            "Xid": "dd56a939-08fa-4d18-bd57-64d8094a5606",
            "Cavv": "AJkBCQIGiIYplVGQaQaIAAAAAAA=",
            "AuthenticationStatus": "Y",
            "ProtocolVersion": "2.1.0",
            "FingerprintIndicator": "U",
            "DsTransId": "838c2d2b-4def-415a-9046-de899b25bb4f",
            "ResponseCode": "3D0",
            "CardholderInfo": "Additional authentication is needed for this transaction, 
             'please contact(Issuer Name) at xxx - xxx - xxx'." 
              //this message needs to be displayed to the cardholder if received
        }
    },
    "PanToken": "1glhritqittv5cslkx5awmljha8cjrntjjnawagki4czpg9qap",
    "OrderIdentifier": "Your order identifier from the payload should be reflected here",
    "SpiToken": "SPI TOKEN will be here"
}
```

```
<script>
window.onload = redirectParent;
function redirectParent() {
window.parent.location = './AuthenticationResult'; //Adjust the page location to your needs
}
</script>
```

```
<script>
window.onload = redirectParent;
function redirectParent() {
window.parent.location = './AuthenticationResult'; //Adjust the page location to your needs
}
</script>
```

```
"SPI_TOKEN"
```

```
"SPI_TOKEN"
```

```
{
    "TransactionType": 1,
    "Approved": true,
    "AuthorizationCode": "123456",
    "TransactionIdentifier": "Your TransactionIdentifier from the payload should be reflected here",
    "TotalAmount": 1.00,
    "CurrencyCode": "840",
    "RRN": "307522590956",
    "CardBrand": "Visa",
    "IsoResponseCode": "00",
    "ResponseMessage": "Transaction is approved",
    "PanToken": "1glhritqittv5cslkx5awmljha8cjrntjjnawagki4czpg9qap",
    "OrderIdentifier": "Your order identifier from the payload should be reflected here"
}
```

```
{
    "TransactionType": 1,
    "Approved": true,
    "AuthorizationCode": "123456",
    "TransactionIdentifier": "Your TransactionIdentifier from the payload should be reflected here",
    "TotalAmount": 1.00,
    "CurrencyCode": "840",
    "RRN": "307522590956",
    "CardBrand": "Visa",
    "IsoResponseCode": "00",
    "ResponseMessage": "Transaction is approved",
    "PanToken": "1glhritqittv5cslkx5awmljha8cjrntjjnawagki4czpg9qap",
    "OrderIdentifier": "Your order identifier from the payload should be reflected here"
}
```

### Tables

| Endpoint | Description | Type | Method | URL |
| --- | --- | --- | --- | --- |
| Alive | Gateway status | Non-financial | GET | <API Root>/api/alive |
| Auth | Performs an authorization securing funds for later capture. | Financial | POST | <API Root>/api/spi/auth |
| Sale | Performs an authorization with capture. | Financial | POST | <API Root>/api/spi/sale |
| RiskMgmt | Non-financial transaction. Used for 3DS authentication only or to tokenize a card. | Non-financial | POST | <API Root>/api/spi/riskmgmt |
| Payment | Payment Completion for3DS pre-authenticatedsale or authorizationtransactions. | Financial | POST | <API Root>/api/spi/payment |
| Capture | Captures a previously authorized transaction. | Financial | POST | <API Root>/api/capture |
| Refund | Refunds a previously authorized transaction | Financial | POST | <API Root>/api/refund |
| Void | Voids an authorization. | Financial | POST | <API Root>/api/void |

| Step | Description |
| --- | --- |
| 1.1 | The merchant web server displays the finalized shopping cart to the cardholder. |
| 1.2 | The cardholder checks out. |
| 1.3 | The merchant collects the cardholder payment information and sends an Auth, Sale, or RiskMgmt request (that includes the relevant cardholder and payment details) with the 3DS flag enabled. |
| 1.4 | The Powertranz server authenticates the request coming from the merchant, generates a SpiToken, and replies to the merchant server withRedirectDataand an IsoResponseCode of SP4.  If the request does not pass basic validation an error response will be returned. |
| 1.5 | The RedirectData can be found within the response received from the Auth/Sale/RiskMgmt endpoint. The response received contains an HTML form accompanied by JavaScript code. This code is then injected into an iFrame  which resides within the cardholder's browser, to initiate the subsequent steps .The iFrame, functioning within the cardholder's browser, interacts with PowerTranz and the appropriate 3DS servers, depending on the specific type of 3DS authentication that is necessary. Throughout this process, there are two potential scenarios: a fully "Frictionless" flow or the presentation of a challenge window (known as the Challenge flow) to the cardholder. Once the process is successfully completed, the iFrame is redirected to the MerchantResponseUrl, effectively restoring control of the flow to the Merchant application. For a practical example and code implementation, please consult theRecipe Section. |
| 1.6 | Powertranz responds with the 3DS authentication result to the merchant server via the cardholder browser. Note that this is not a financial transaction and is the result of the 3DS authentication only. If the card does not support 3DS authentication an isoResponseCode of SP1 will be returned . |
| 1.7 | Based on the response, the merchant determines if they want to proceed with payment completion. If the merchant chooses to proceed with the transaction, a payment completion is sent using the SpiToken and sending a Payment request. The payment completion needs to be sent within 5 minutes. After 5 minutes, the SpiToken will be unavailable. The authorization request is then sent from the PowerTranz server to the processor and to the issuing bank. |
| 1.8 | Powertranz returns the Auth/Sale payment response to the merchant server. |
| 1.9 | The merchant server then displays the final results to the cardholder browser. If the merchant originally called a Sale, the financial transaction is now complete, and then, following settlement (not controlled by PowerTranz), the cardholder will be billed, and the merchant account will be credited. If the merchant called an Auth, there will be a hold on funds, but a Capture must be sent when the merchant is ready to finalize the transaction and bill the cardholder. |


---

## Test Cards and Cases

**URL:** https://developer.powertranz.com/docs/test-cards-and-cases  
**Path:** `/docs/test-cards-and-cases`

There are two primary process flows for 3DS - frictionless and challenge. Frictionless occurs when no cardholder interaction is required during the authentication process. Challenge flow involves redirecting the cardholder browser to the issuer bank ACS server to complete one or more "challenges" before the authentication result is returned. Support for fingerprinting is determined by the issuer bank ACS server, and this can be included in both frictionless and challenge flows. The test cards will determine the 3DS authentication and authorization results.
Authorizations will approve for the following test cases
Test Case
Card Number
3DS Version
PW
Notes
V2-01-YA
4012000000020071
2.x.x
Frictionless, Status=Y
V2-02-AA
4012000000020089
2.x.x
Frictionless, Status=A
M2-01-YA
5100270000000023
2.x.x
Frictionless, Status=Y
V2-03-YA
4012000000020006
2.x.x
3ds2
Challenge, Status=Y
M2-03-YA
5100270000000031
2.x.x
3ds2
Challenge, Status=Y
V2-04-YA
4012010000020070
2.x.x
Frictionless, Fingerprinting, Status=Y
V2-05-AA
4012010000020088
2.x.x
Frictionless, Fingerprinting, Status=A
M2-04-YA
5100271000000120
2.x.x
Frictionless, Fingerprinting, Status=Y
V2-06-YA
4012010000020005
2.x.x
3ds2
Challenge, Fingerprinting, Status=Y
VI-01-0A
4333333333332222
non-3DS
Non-3DS Visa
MC-01-0A
5333333333332222
non-3DS
Non-3DS Mastercard
A2-01-YA*
341111000000009
2.x.x
Frictionless, Status=Y
A2-02-AA
341111000000011
2.x.x
Frictionless, Status=A
A2-03-YA
341112000000001
2.x.x
3ds2
3ds2 Challenge, Fingerprinting, Status=Y
A2-04-YA
341111000000037
2.x.x
3ds2
3ds2 Challenge, Status=Y
A2-05-YA
341112000008012
2.x.x
Frictionless, Fingerprinting, Status=Y
AX-01-0A
343333333333335
non-3DS
Non-3DS AMEX
DS-01-0A
6011111111111111
non-3DS
Discover
JC-01-0A
3528111111111108
non-3DS
JCB
Authorizations will decline or not be available for the following test cases
Test Case
Card Number
3DS Version
PW
Notes
V2-01- ND
4012000000020121
2.x.x
Frictionless, Status=N, Payment Completion not permitted (response code 12)
M2-01-ND
5100270000000098
2.x.x
Frictionless, Status=N, Payment Completion not permitted (response code 12)
M2-02-ND
5100270000000056
2.x.x
Challenge, Status=N, Payment Completion not permitted (response code 12)
M2-02-RA
5100270000000072
2.x.x
Frictionless, Status=R
V2-02-AD
4666666666662222
2.x.x
Frictionless, Status = A, ISO Response Code = 05, CVV Response = N
M2-03-UD
5555666666662222
2.x.x
Frictionless, Status=U, ISO Response Code = 05
V2-03-AD
4111111111119999
2.x.x
Frictionless, Status = A, ISO Response Code = 98
M2-04-AD
5111111111113333
2.x.x
Frictionless, Status = A, ISO Response Code = 05
V2-04-YD
4111111111110000
2.x.x
3ds2
Challenge, Status =Y, ISO Response Code = 91
M2-05-YD
5111111111110000
2.x.x
3ds2
Challenge, Status=Y, ISO Response Code = 91
A2-01-ND
341111000000029
2.x.x
Frictionless, Status=N,  Payment Completion not permitted (response code 12)
DS-01-0D
6011111111111152
non-3DS
Discover
JC-01-0D
3528111111111157
non-3DS
JCB
Validate with the Powertranz team
if AMEX 3DS is currently supported for your account. Many acquirers only have 3DS2 support for Mastercard and Visa.
*For 3DS2 cardholder challenges: to bypass the challenge window generated by our test card, you will need to input the password "3ds2" (no quotation marks).

### Tables

| Test Case | Card Number | 3DS Version | PW | Notes |
| --- | --- | --- | --- | --- |
| V2-01-YA | 4012000000020071 | 2.x.x |  | Frictionless, Status=Y |
| V2-02-AA | 4012000000020089 | 2.x.x |  | Frictionless, Status=A |
| M2-01-YA | 5100270000000023 | 2.x.x |  | Frictionless, Status=Y |
| V2-03-YA | 4012000000020006 | 2.x.x | 3ds2 | Challenge, Status=Y |
| M2-03-YA | 5100270000000031 | 2.x.x | 3ds2 | Challenge, Status=Y |
| V2-04-YA | 4012010000020070 | 2.x.x |  | Frictionless, Fingerprinting, Status=Y |
| V2-05-AA | 4012010000020088 | 2.x.x |  | Frictionless, Fingerprinting, Status=A |
| M2-04-YA | 5100271000000120 | 2.x.x |  | Frictionless, Fingerprinting, Status=Y |
| V2-06-YA | 4012010000020005 | 2.x.x | 3ds2 | Challenge, Fingerprinting, Status=Y |
| VI-01-0A | 4333333333332222 | non-3DS |  | Non-3DS Visa |
| MC-01-0A | 5333333333332222 | non-3DS |  | Non-3DS Mastercard |
| A2-01-YA* | 341111000000009 | 2.x.x |  | Frictionless, Status=Y |
| A2-02-AA | 341111000000011 | 2.x.x |  | Frictionless, Status=A |
| A2-03-YA | 341112000000001 | 2.x.x | 3ds2 | 3ds2 Challenge, Fingerprinting, Status=Y |
| A2-04-YA | 341111000000037 | 2.x.x | 3ds2 | 3ds2 Challenge, Status=Y |
| A2-05-YA | 341112000008012 | 2.x.x |  | Frictionless, Fingerprinting, Status=Y |
| AX-01-0A | 343333333333335 | non-3DS |  | Non-3DS AMEX |
| DS-01-0A | 6011111111111111 | non-3DS |  | Discover |
| JC-01-0A | 3528111111111108 | non-3DS |  | JCB |

| Test Case | Card Number | 3DS Version | PW | Notes |
| --- | --- | --- | --- | --- |
| V2-01- ND | 4012000000020121 | 2.x.x |  | Frictionless, Status=N, Payment Completion not permitted (response code 12) |
| M2-01-ND | 5100270000000098 | 2.x.x |  | Frictionless, Status=N, Payment Completion not permitted (response code 12) |
| M2-02-ND | 5100270000000056 | 2.x.x |  | Challenge, Status=N, Payment Completion not permitted (response code 12) |
| M2-02-RA | 5100270000000072 | 2.x.x |  | Frictionless, Status=R |
| V2-02-AD | 4666666666662222 | 2.x.x |  | Frictionless, Status = A, ISO Response Code = 05, CVV Response = N |
| M2-03-UD | 5555666666662222 | 2.x.x |  | Frictionless, Status=U, ISO Response Code = 05 |
| V2-03-AD | 4111111111119999 | 2.x.x |  | Frictionless, Status = A, ISO Response Code = 98 |
| M2-04-AD | 5111111111113333 | 2.x.x |  | Frictionless, Status = A, ISO Response Code = 05 |
| V2-04-YD | 4111111111110000 | 2.x.x | 3ds2 | Challenge, Status =Y, ISO Response Code = 91 |
| M2-05-YD | 5111111111110000 | 2.x.x | 3ds2 | Challenge, Status=Y, ISO Response Code = 91 |
| A2-01-ND | 341111000000029 | 2.x.x |  | Frictionless, Status=N,  Payment Completion not permitted (response code 12) |
| DS-01-0D | 6011111111111152 | non-3DS |  | Discover |
| JC-01-0D | 3528111111111157 | non-3DS |  | JCB |


---

## Transaction Review

**URL:** https://developer.powertranz.com/docs/transaction-review  
**Path:** `/docs/transaction-review`

In the Kount Portal, you have the option to review a transaction by accessing the "REPORTS" area and selecting the "Order Search" option.
The "Order Search" function in Kount is a feature that allows merchants or fraud analysts, to search and retrieve detailed information about transactions processed through their online platform or system. This function is an integral part of Kount's fraud prevention and risk management capabilities.
The primary purpose of the "Order Search" function is to retrieve information about individual transactions. Users can input specific search criteria to filter and locate transactions of interest.
Kount Portal - Order Search
When a transaction is selected (By clicking "details") from the search results, Kount portal displays information about that transaction. This could include customer details, order specifics, payment information, shipping details, and any associated risk assessment data.
Kount Portal - Transaction Details
Using retrieved transaction details, users can review and analyze the transaction's legitimacy and potential risk. Also, users can assess whether the transaction aligns with typical patterns or if it exhibits any red flags indicating possible fraudulent activity.


---

## Transaction Risk Assessment

**URL:** https://developer.powertranz.com/docs/transaction-risk-assessment  
**Path:** `/docs/transaction-risk-assessment`

As a merchant using Kount's fraud prevention solution via Powertranz SPI integration, here are some recommendations to effectively assess and manage your risk:
Understand Kount's Capabilities
: Familiarize yourself and your team with the features and functionalities of Kount's fraud prevention platform. Ensure that you understand how Kount assesses transactions and generates risk scores.
Define Risk Tolerance
: Determine your business's risk tolerance level. Consider factors such as industry norms, transaction volume, and historical fraud patterns to set appropriate risk thresholds.
Customize Rule Sets
: Tailor Kount's rule sets to align with your specific business needs. Create custom rules based on your industry, customer base, and typical transaction patterns. Regularly review and optimize these rules as needed.
Leverage Data Network Insights
: Make the most of Kount's data network, which aggregates and analyzes transaction data from multiple merchants. Use the insights gained from this collective intelligence to enhance your risk assessment strategies.
Monitor Real-time Reports and Alerts
: Regularly review Kount's real-time transaction reports and alerts. Pay attention to any suspicious activities or anomalies and take prompt actions to mitigate risks.
Stay Informed on Fraud Trends
: Stay updated with the latest fraud trends and tactics. Participate in webinars, training sessions, and seminars offered by Kount to learn about emerging threats and best practices.
Analyze Performance Metrics
: Continuously assess the performance of Kount's fraud prevention measures. Monitor key metrics, including chargeback rates, false positives, and the impact on your bottom line.
Regular Risk Assessments
: Conduct periodic risk assessments to evaluate the effectiveness of Kount's fraud prevention solution. Adjust your risk management strategies based on the results and evolving business needs.
Educate Your Team
: Educate your team, especially customer support and fraud prevention personnel, on how to identify and respond to potential fraud indicators. Establish protocols for handling flagged transactions.
Stay Compliant
: Ensure that your use of Kount's services complies with relevant regulations and industry standards, especially concerning data privacy and customer information.


---

## Transaction Risk Analysis

**URL:** https://developer.powertranz.com/docs/transaction-risk-management  
**Path:** `/docs/transaction-risk-management`

Combining "ECI" and "3DS Authentication Status" to estimate risk level


---

## User Management

**URL:** https://developer.powertranz.com/docs/user-management  
**Path:** `/docs/user-management`

From Kount admin menu you can control and manage user access to the Kount platform. This includes the ability to create, modify, and deactivate user accounts.
Kount Portal - User Management
Password policies are rules and requirements to ensure the security of user accounts and sensitive data within the Kount platform. These policies help prevent unauthorized access and ensure that passwords are strong and regularly updated. you can configure password policies based on your organization requirements.
Kount Portal - Password Policy


---

## VIP List

**URL:** https://developer.powertranz.com/docs/vip-list  
**Path:** `/docs/vip-list`

VIP Lists in Kount's fraud prevention system  enable you to create and maintain lists of individuals, customers, or entities that you want to treat differently in terms of transaction evaluation. These lists help you customize the risk assessment process for specific parties based on their transaction specific information.
For example, you can use VIP Lists to always allow transactions from specific email addresses or device IDs that are associated with genuine customers or partners. Transactions from these safe and trusted parties may be automatically approved reducing the need for further review.
VIP Lists can also be employed to block certain email addresses or device IDs that have been linked to fraudulent or suspicious activity in the past. Transactions originating from these forbidden sources can be flagged for review or declined.
Kount Portal - VIP List


---

## Recipes

**URL:** https://developer.powertranz.com/recipes  
**Path:** `/recipes`

Recipes


---

## /3DS2/Authenticate

**URL:** https://developer.powertranz.com/reference  
**Path:** `/reference`


---

## /Alive

**URL:** https://developer.powertranz.com/reference/get_alive  
**Path:** `/reference/get_alive`


---

## /Transactions/{transactionIdentifier}

**URL:** https://developer.powertranz.com/reference/get_transactions-transactionidentifier  
**Path:** `/reference/get_transactions-transactionidentifier`


---

## /3DS2/Authenticate

**URL:** https://developer.powertranz.com/reference/post_3ds2-authenticate  
**Path:** `/reference/post_3ds2-authenticate`


---

## /Auth

**URL:** https://developer.powertranz.com/reference/post_auth  
**Path:** `/reference/post_auth`


---

## /Capture

**URL:** https://developer.powertranz.com/reference/post_capture  
**Path:** `/reference/post_capture`


---

## /Payment

**URL:** https://developer.powertranz.com/reference/post_payment  
**Path:** `/reference/post_payment`


---

## /Refund

**URL:** https://developer.powertranz.com/reference/post_refund  
**Path:** `/reference/post_refund`


---

## /RiskMgmt

**URL:** https://developer.powertranz.com/reference/post_riskmgmt  
**Path:** `/reference/post_riskmgmt`


---

## /Sale

**URL:** https://developer.powertranz.com/reference/post_sale  
**Path:** `/reference/post_sale`


---

## /spi/Auth

**URL:** https://developer.powertranz.com/reference/post_spi-auth  
**Path:** `/reference/post_spi-auth`


---

## /spi/Payment

**URL:** https://developer.powertranz.com/reference/post_spi-payment  
**Path:** `/reference/post_spi-payment`


---

## /spi/RiskMgmt

**URL:** https://developer.powertranz.com/reference/post_spi-riskmgmt  
**Path:** `/reference/post_spi-riskmgmt`


---

## /spi/Sale

**URL:** https://developer.powertranz.com/reference/post_spi-sale  
**Path:** `/reference/post_spi-sale`


---

## /Void

**URL:** https://developer.powertranz.com/reference/post_void  
**Path:** `/reference/post_void`


---

