class FeedbackForm{

elements ={
  subject : () => cy.get('#subject'),
  issue : () => cy.get("#issue")
   }
    

  selectSubject(text){
  this.elements.subject().select(text);
  }
    
  selectIssue(text){
    this.elements.issue().select(text);
    }
    
}
export default FeedbackForm;

