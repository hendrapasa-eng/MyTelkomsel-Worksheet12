# Product Requirements Document (PRD)

## 1. Product overview
**Product:** MyTelkomsel package-purchase UX prototype  
**Artifact:** Worksheet 12 interactive front-end prototype  
**Platform:** Responsive web prototype  
**Technology:** HTML, CSS, vanilla JavaScript

The prototype demonstrates a package-purchase flow in which example user details are displayed for review before payment. The design aims to reduce repeated manual entry and help users verify the destination number.

## 2. Problem statement
When purchasing an internet package, users may need to enter or verify personal destination details. Re-entering the same details can add friction and create opportunities for input errors. This prototype explores a flow that presents example saved details before payment, allowing the user to review or edit them.

This is a design hypothesis for the coursework prototype, not a claim about the behavior of the live MyTelkomsel application.

## 3. Product goal
Make the package-purchase flow easier to understand by:
- presenting available packages clearly;
- showing example user data before payment;
- allowing the user to edit the displayed name and phone number;
- validating required details before continuing;
- showing a clear order summary and payment-method choices;
- communicating payment limitations and simulated completion.

## 4. Target user
A Telkomsel customer who wants to purchase an internet package and prefers not to repeatedly type the same destination details.

## 5. Primary user story
As a user purchasing an internet package, I want my previously supplied destination details to be displayed for review, so that I can confirm or correct them without re-entering all information from scratch.

## 6. Scope

### In scope
- Dashboard with a demo pulse balance and quick navigation.
- Three selectable internet package options.
- Package detail view.
- User-data review and edit controls.
- Basic validation for name and phone number.
- Payment summary and selectable demo payment methods.
- Insufficient-balance feedback for pulse payment.
- Simulated success state.
- Transaction history for successful simulated transactions in the current page session.

### Out of scope
- Real MyTelkomsel account login or authentication.
- Real customer profile retrieval or storage.
- Backend services, APIs, or database.
- Real payment processing, billing, or provider integration.
- Persistent transaction history.
- Production security, privacy, and operational controls.

## 7. Current prototype data
| Item | Example value |
|---|---|
| Displayed user | Hendra |
| Example full name | Hendra Pasa |
| Example phone number | 0812-3456-7890 |
| Demo pulse balance | Rp25.000 |
| Combo Sakti | 15 GB, Rp50.000, 30 hari |
| Internet OMG! | 25 GB, Rp75.000, 30 hari |
| Internet | 10 GB, Rp35.000, 14 hari |

All values above are sample data embedded in the prototype.

## 8. Functional requirements
- **FR-01 Dashboard:** The prototype shall display a dashboard with a demo balance and navigation to package purchase and transaction history.
- **FR-02 Package selection:** The user shall be able to select one of the three displayed packages.
- **FR-03 Package details:** The prototype shall display the selected package name, quota, validity, and price.
- **FR-04 User data:** The prototype shall display example name and phone number values before payment.
- **FR-05 Edit data:** The user shall be able to enable editing of the displayed name and phone number.
- **FR-06 Validation:** The prototype shall prevent continuation when the name is blank or the phone number contains fewer than 10 digits.
- **FR-07 Payment summary:** The prototype shall display the selected package, destination number, and total price.
- **FR-08 Payment methods:** The prototype shall offer pulse, e-wallet (simulation), and bank transfer (simulation) choices.
- **FR-09 Pulse balance:** The prototype shall disable the pay action when pulse is selected and the fixed demo balance is lower than the selected package price.
- **FR-10 Simulated purchase:** For an enabled payment method, the prototype shall show a simulated success state and add the transaction to in-memory history.
- **FR-11 History:** The prototype shall display successful simulated transactions recorded during the current page session.

## 9. Non-functional and UX requirements
- Use responsive layouts for desktop and smaller screens.
- Maintain readable text hierarchy and visible interactive controls.
- Provide clear labels and feedback for user actions.
- Keep navigation consistent across the purchase flow.
- Avoid implying that a simulated transaction is a real purchase.

## 10. Main user flow
Dashboard → Beli Paket → Select package → Package detail → User-data confirmation → Payment summary → Simulated success → Transaction history.

Users can navigate back to preceding steps using the provided back controls. Dashboard navigation can also open transaction history.

## 11. Success measures for prototype review
The prototype can be reviewed qualitatively by checking whether users can:
- identify and select a package;
- understand the package details;
- locate and review the displayed user data;
- edit the data and understand the validation feedback;
- understand the payment summary;
- recognize why pulse payment may be unavailable;
- distinguish the simulated success state from a real transaction;
- find the transaction in the session history.

No quantitative usability results are asserted in this PRD. Those must be collected through actual user testing.

## 12. Assumptions and constraints
- The displayed profile details and balance are demonstration values.
- The “saved data” presentation is illustrative; the current implementation does not retrieve data from an account or persist edits.
- The save-data checkbox is visible but has no persistence behavior in the current JavaScript.
- Transaction records are stored in a JavaScript array and are lost when the page is reloaded.
- Payment methods are simulations only.
- This artifact describes the current coursework prototype, not a production-ready service.
