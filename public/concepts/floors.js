(() => {
  const list = document.querySelector('#floor-directory dl');
  const floors = Array.from(list.children);
  const scenes = [
    'M44 19h7v-7h8v7h7v8h-7v7h-8v-7h-7z M12 39V26h22v13m-22-8h22M78 39V23h18v16m-18-12h18',
    'M55 3v10m-14 0q14 23 28 0M46 13q9 22 18 0M55 13v16M14 32h24m-12 0v10m-16-15v9h8v6m24-15v9h-8v6M72 32h24m-12 0v10m-16-15v9h8v6m24-15v9h-8v6',
    'M10 40V15h30v25m-30-8h30M10 24h30m-25 0v-6m6 6v-6m6 6v-6m6 6v-6M16 32v-5m8 5v-5m8 5v-5M46 42V17h15v25M70 42V30h29v12M76 22h8l-1 8h-6zM80 22l2-5M90 22h7l-1 8h-5zM94 22l2-5',
    'M24 4v9l-6 7h12l-6-7M85 4v9l-6 7h12l-6-7M12 31h24m-12 0v11m-15-17v11h8v6m22-17v11h-8v6M73 31h24m-12 0v11m-15-17v11h8v6m22-17v11h-8v6M47 29h15q-8 12-15 0l-6-4M51 25q-4-4 0-8m7 8q-4-4 0-8'
  ];
  const copy = [
    ['The clinic is planned for the fourth floor and is not open. Visitors could pick up groceries downstairs after an appointment.', 'চারতলার ক্লিনিকটি এখনও খোলেনি। ভবিষ্যতে রোগীরা নিচতলায় বাজার করতে পারবেন।','La clínica prevista para la cuarta planta aún no abre. Tras una consulta se podría hacer la compra abajo.','四楼诊所尚未开放。将来看诊后可以下楼买菜。','चौथी मंज़िल पर प्रस्तावित क्लिनिक अभी खुला नहीं है। मुलाकात के बाद नीचे खरीदारी की जा सकेगी।'],
    ['A wedding guest could try a local maker’s sweets at Meridian Hill and find them downstairs at Nature’s Bazaar.', 'মেরিডিয়ান হিলের বিয়েতে স্থানীয় মিষ্টি চেখে নিচে নেচারস বাজারে তা কেনা যেতে পারে।','Los invitados a una boda podrían probar dulces locales y encontrarlos en Nature’s Bazaar.','婚宴宾客可以品尝本地甜点，再到楼下的超市选购。','शादी में चखी स्थानीय मिठाइयाँ नीचे बाज़ार में भी मिल सकती हैं।'],
    ['Pearl & Leaf sits inside Nature’s Bazaar. Shoppers can order milk tea while they browse the market.', 'নেচারস বাজারের ভেতরে কেনাকাটার ফাঁকে পার্ল অ্যান্ড লিফে দুধ চা অর্ডার করা যাবে।','Pearl & Leaf está dentro de Nature’s Bazaar. Podrás pedir té con leche mientras compras.','在 Nature’s Bazaar 购物时，可以在店内的 Pearl & Leaf 点一杯奶茶。','बाज़ार के अंदर ही पर्ल एंड लीफ़ से खरीदारी के दौरान दूध की चाय मँगाई जा सकेगी।'],
    ['Desi Dragon is developing menus for Meridian Hill, bringing the cellar kitchen’s wok cooking to celebrations upstairs.', 'ডেসি ড্রাগন ওপরের তলায় মেরিডিয়ান হিলের অনুষ্ঠানের জন্য মেনু তৈরি করছে।','Desi Dragon prepara menús para llevar su cocina al wok a los eventos de Meridian Hill.','Desi Dragon 正为楼上 Meridian Hill 的庆典设计菜单。','देसी ड्रैगन ऊपर मेरिडियन हिल के समारोहों के लिए मेन्यू बना रहा है।']
  ];
  const guide = document.createElement('div');
  guide.className = 'floor-guide';
  list.before(guide);
  guide.append(list);
  list.setAttribute('aria-live','polite');
  function select(index) {
    floors.forEach((row,i) => {
      row.hidden = i !== index;
      guide.children[i].setAttribute('aria-pressed', String(i === index));
    });
  }
  floors.forEach((row,i) => {
    const button = document.createElement('button');
    button.type = 'button';
    const level = '<path d="M3 0v46h104V0M0 2h110M7 5h96v37H7z"/>';
    const art = i === 1 ? level + '<path d="'+scenes[i]+'"/><g transform="translate(0 46)">'+level+'<path d="'+scenes[i]+'"/></g>' : level+'<path d="'+scenes[i]+'"/>';
    button.innerHTML = '<svg aria-hidden="true" viewBox="0 0 110 '+(i===1?92:46)+'" fill="none" stroke="currentColor">'+art+'</svg><span><small></small><strong></strong></span>';
    button.querySelector('small').textContent = row.querySelector('dt').textContent;
    button.querySelector('strong').textContent = Array.from(row.querySelectorAll('a'),a=>a.firstChild.textContent.trim()).join(' · ');
    button.onclick = () => select(i);
    guide.insertBefore(button,list);
    const detail = document.createElement('p');
    detail.textContent = copy[i][0];
    ['bn','es','zh-CN','hi'].forEach((lang,j) => {
      const dict = window.SITE_TRANSLATIONS?.[lang];
      if (dict) dict[copy[i][0]] = copy[i][j+1];
    });
    row.querySelector('dd').prepend(detail);
  });
  select(2);
})();
