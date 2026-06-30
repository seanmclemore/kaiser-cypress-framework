
const datajson = require ('../fixtures/translations/translations.json')
const updateMyInfoFaqsJson = require ('../fixtures/translations/faqs/updateMyInfo.json')
import feedbackform from "../pageobjects/feedbackform";


  
describe('Go to homePage', () => {
  beforeEach(() => {
    const feedbackform1 = new feedbackform();

    cy.visit('')
    const X1 =searchText("Personal Preferences");
    cy.log("getTranslation for subject"+ X1)
    feedbackform1.selectSubject(X1);
      
    const X2 =searchText("How do I update my information?");
    cy.log("getTranslation for Issue"+ X2)
    feedbackform1.selectIssue(X2);
  })



    it('Scenario #1: Personal preference - FAQ: How do I update my name?', () => {
      const faqLinkText =getFaqLinkText("How do I update my name?");
      cy.log("click on the faq link:  "+ faqLinkText)
      cy.get('.faqListItem').contains('a', faqLinkText).click();

     let result = getFaqContentTranslation("How do I update my name?");
      
     // Iterate over each text in the list and verify its presence on the page
      result.forEach(text => {
        cy.contains(text).should('exist');
      });
    })
  

    it('scenario #2 Personal preference - FAQ: How do I update my personal information?', () => {
      const faqLinkText =getFaqLinkText("How do I update my personal information?");
      cy.log("click on the faq link:  "+ faqLinkText)
      
      cy.get('.faqListItem').contains('a', faqLinkText).click();

      let result = getFaqContentTranslation("How do I update my personal information?");
       // Iterate over each text in the list and verify its presence on the page
       result.forEach(text => {
        cy.contains(text).should('exist');
      });
    })
      
  
})//end of describe

function getFaqContentTranslation(faqName){

  var urlLang = getLanguage();
    let result;
    
    cy.log("FiunalParam: "+urlLang)
    
     
      updateMyInfoFaqsJson.forEach(item => {
        if(item.faq== faqName){
         
          if(urlLang== "ES"){
          result = item.content_ES;
          cy.log("SPANISH FAQ: "+result)
          }else{
            result = item.content_EN;
            cy.log("ENGLISH FAQ: "+result)
          }
        }
        
      });
    
    return result;
}

function getFaqLinkText(text){

  var urlLang = getLanguage();
    let translatedText;
    
    cy.log("FiunalParam: "+urlLang)
    if (urlLang== "ES"){
     
      updateMyInfoFaqsJson.forEach(item => {
        if(item.faq== text){
          translatedText = item.faq_ES
          cy.log("FAQ It's in SPANISH: "+translatedText)
        }
      });
     
    }else{
    translatedText= text;
    cy.log("FAQ It's in ENGL: "+translatedText)
    }
    return translatedText;
}


function searchText(text){

var urlLang = getLanguage();
  let translatedText;
  
  cy.log("FiunalParam: "+urlLang)
  if (urlLang== "ES"){
   
     datajson.forEach(test => {
      if(test.name== text){
        translatedText = test.ES
        cy.log("It's in SPANISH: "+translatedText)
      }
    });
   
  }else{
  translatedText= text;
  cy.log("It's in ENGL: "+translatedText)
  }
  return translatedText;
}


function getLanguage(){
  var urlLang;
  const baseUrl = Cypress.config('baseUrl');
  cy.log("myUrl: "+ baseUrl);

  const containsSubstring = baseUrl.includes('language=es');
  if(containsSubstring){
    cy.log("Param SPANISH ")
    urlLang= "ES";
  }else{
    cy.log("Param Engl: ")
    urlLang= "EN";
  }
  return urlLang;
}



  

