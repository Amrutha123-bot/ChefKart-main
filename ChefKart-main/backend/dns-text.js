const dns = require("dns").promises;

(async () => {
  try {
    const result = await dns.resolveSrv(
      "_mongodb._tcp.cluster0.11w8iau.mongodb.net"
    );
    console.log("SUCCESS");
    console.log(result);
  } catch (err) {
    console.log("FAILED");
    console.error(err);
  }
})();