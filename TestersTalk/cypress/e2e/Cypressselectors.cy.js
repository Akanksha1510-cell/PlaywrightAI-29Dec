// const { describe } = require("mocha");

describe("Test suite", ()=>{

it("Cypress selector test",()=>{

cy.visit("https://www.google.com/search?q=javascript+by+testers+talk&sca_esv=adfd38bc1a36b954&source=hp&ei=kHa1aKbIE_Owvr0Pxbmm6Qg&iflsig=AOw8s4IAAAAAaLWEoNEtc2efban-M_I1Gz_bwfYhHMCm&ved=0ahUKEwim0I7DrrePAxVzmK8BHcWcKY0Q4dUDCBA&uact=5&oq=javascript+by+testers+talk&gs_lp=Egdnd3Mtd2l6IhpqYXZhc2NyaXB0IGJ5IHRlc3RlcnMgdGFsa0itWVCJCViIUXABeACQAQCYAeEBoAG8H6oBBjAuMjQuMrgBA8gBAPgBAZgCFKACxxioAgrCAgoQABgDGOoCGI8BwgIMEAAYAxjqAhgKGI8BwgILEAAYgAQYkQIYigXCAgsQABiABBixAxiDAcICCBAAGIAEGLEDwgILEAAYgAQYsQMYigXCAgoQABiABBhDGIoFwgINEC4YgAQYQxjlBBiKBcICChAuGIAEGEMYigXCAg4QABiABBiRAhixAxiKBcICDRAAGIAEGLEDGEMYigXCAgUQABiABMICBRAuGIAEwgIGEAAYFhgewgILEAAYgAQYhgMYigXCAgUQABjvBcICCBAAGKIEGIkFwgIIEAAYgAQYogSYAw_xBY8MvNvDLjRLkgcGMS4xNy4yoAfbdLIHBjAuMTcuMrgHtxjCBwowLjEuMTMuNS4xyAeFAQ&sclient=gws-wiz");

// cy.get('textarea[aria-label="Search"]').type('javascript by testers talk').type('Enter')

cy.get('textarea[aria-label="Search"]').then((element)=>{

    cy.log('Text from Google', + element.text());
})


})





})