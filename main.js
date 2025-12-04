$(window).on("scroll", function() {
    var scrollTop= $(window).scrollTop();
    if(scrollTop >= 50)
    {
        $('body').addClass('fixed-header');
    }
    else{
        $('body').removeClass('fixed-header');
    }
});

$(document).ready(function() {

    new Typed('#type-it', {
        strings: ['Developer','Designer','Public Speaker'],
        typeSpeed: 100,
        loop:true
      });
})


window.onload = function() {
    document.getElementById('contact-form').addEventListener('submit', function(event) {
        event.preventDefault();
        // these IDs from the previous steps
        emailjs.sendForm('service_pl5cqwk', 'template_rarazk3', this)
            .then(() => {
                console.log('SUCCESS!');
            }, (error) => {
                console.log('FAILED...', error);
            });
    });
}


function soon(){
    alert("Coming soon") 
}

