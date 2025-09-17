$(document).ready(function () {
  // Ouverture / fermeture du menu
  $('.fa-bars').click(function () {
    $(this).toggleClass('fa-times');
    $('.navbar').toggleClass('nav-toggle');
  });

  // Fermer le menu quand on scroll ou recharge la page
  $(window).on('scroll load', function () {
    $('.fa-bars').removeClass('fa-times');
    $('.navbar').removeClass('nav-toggle');
  });
});
