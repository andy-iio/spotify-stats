function average(arr) {
    return arr.reduce((a,b)=>a+b,0)/arr.length;
  }
  
  const params = new URLSearchParams(window.location.search);
  const token = params.get("access_token");
  
  if (token) {
    document.querySelector("a.btn-success").style.display = "none";
  
    fetch(`/me?token=${token}`)
      .then(res=>res.json())
      .then(data=>{
        //top tracks
        new Chart(document.getElementById("tracksChart"), {
          type:"bar",
          data:{
            labels:data.tracks.map(t=>t.name),
            datasets:[{label:"Popularity", data:data.tracks.map(t=>t.popularity), backgroundColor:"rgba(30,215,96,0.7)"}]
          },
          options:{responsive:true, plugins:{legend:{display:false}}, scales:{y:{beginAtZero:true}}}
        });
  
        //top artists
        new Chart(document.getElementById("artistsChart"), {
          type:"bar",
          data:{
            labels:data.artists.map(a=>a.name),
            datasets:[{label:"Popularity", data:data.artists.map(a=>a.popularity), backgroundColor:"rgba(0,200,255,0.7)"}]
          },
          options:{responsive:true, plugins:{legend:{display:false}}, scales:{y:{beginAtZero:true}}}
        });
  
        //genres
        new Chart(document.getElementById("genresChart"), {
          type:"pie",
          data:{
            labels:data.genres.map(g=>g.name),
            datasets:[{data:data.genres.map(g=>g.count), backgroundColor:[
              "#1DB954","#191414","#1ED760","#FF6F61","#FFD700","#FF4500","#8A2BE2","#FF69B4","#00CED1","#FF6347"
            ]}]
          },
          options:{responsive:true}
        });
  
        //audio features
        const features = data.features;
        const radarData = {
          labels:["Danceability","Energy","Tempo","Valence","Acousticness"],
          datasets:[{
            label:"Average",
            data:[
              average(features.map(f=>f.danceability)),
              average(features.map(f=>f.energy)),
              average(features.map(f=>f.tempo))/200, // normalize
              average(features.map(f=>f.valence)),
              average(features.map(f=>f.acousticness))
            ],
            backgroundColor:"rgba(30,215,96,0.2)",
            borderColor:"rgba(30,215,96,1)",
            borderWidth:2
          }]
        };
        new Chart(document.getElementById("audioFeaturesChart"), {
          type:"radar",
          data:radarData,
          options:{responsive:true, scales:{r:{beginAtZero:true,max:1}}}
        });
      })
      .catch(err=>console.error(err));
  }
  