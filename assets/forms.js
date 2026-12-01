/* Enquiry form: validates, posts to /api/enquiry (server function), falls back to a prepared email. No fake success. */
(function(){
  var EMAIL='sammiedigital01@gmail.com';
  document.querySelectorAll('form[data-enquiry]').forEach(function(form){
    var status=form.querySelector('.form-status');
    try{var pk=new URLSearchParams(location.search).get('package');if(pk){var d=form.querySelector('[name=description]');if(d&&!d.value)d.value='I am interested in the '+pk+' package. '}}catch(e){}
    function say(msg,cls){status.textContent=msg;status.className='form-status '+cls}
    form.addEventListener('submit',function(e){
      e.preventDefault();
      var ok=true;
      form.querySelectorAll('[required]').forEach(function(el){
        var bad=el.type==='checkbox'?!el.checked:!el.value.trim();
        if(el.type==='email'&&el.value&&!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(el.value))bad=true;
        if(el.name==='description'&&el.value.trim().length<20)bad=true;
        el.classList.toggle('invalid',bad);
        if(bad)ok=false;
      });
      if(!ok){say('Please complete the highlighted fields.','err');return}
      var data={};new FormData(form).forEach(function(v,k){data[k]=v});
      if(data.company_website){return}
      var btn=form.querySelector('button[type=submit]');btn.disabled=true;say('Sending...','');
      fetch('/api/enquiry',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(data)})
        .then(function(r){if(!r.ok)throw new Error('x');say('Thank you. Your enquiry was sent and we will reply by your preferred method.','ok');form.reset()})
        .catch(function(){
          var body=Object.keys(data).filter(function(k){return k!=='company_website'&&k!=='consent'}).map(function(k){return k+': '+data[k]}).join('\n');
          var href='mailto:'+EMAIL+'?subject='+encodeURIComponent('Project enquiry: '+(data.business||''))+'&body='+encodeURIComponent(body);
          say('Online sending is not available right now. Your email app should open with your enquiry ready to send. If it does not, email '+EMAIL+' or message us on WhatsApp.','err');
          window.location.href=href;
        })
        .finally(function(){btn.disabled=false});
    });
  });
})();
