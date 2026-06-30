import feedbackform from "../pageobjects/feedbackform";

describe('click on FAQ form', () => {
    it('FF test', () => {
        const feedbackform1 = new feedbackform();
      cy.visit('/')
      //cy.get('#subject').select("Sign-in / Access");
      feedbackform1.selectSubject("Sign-in / Access");
      //cy.get('#issue').select("Unable to Sign in");
      feedbackform1.selectIssue("Unable to Sign in");
      cy.contains('Help').click();
    })
  })

