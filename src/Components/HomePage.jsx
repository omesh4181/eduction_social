import React from "react";
import { useState } from "react";
import "./HomePage.css";

function HomePage(){
    const [formData,setFormData]=useState({
        rawText:"",
        platforms:[],
    })

    const   [geminiResponse,setGeminiResponse]=useState("")
    async function ContactGemini()
    {
        try{
            const url = 'https://generativelanguage.googleapis.com/v1beta/models/gemini-2.0-flash:generateContent';
            const options = {
            method: 'POST',
            headers: {
             'content-type': 'application/json',
             'X-goog-api-key': 'AIzaSyCGDayUQUdjW8LKON1YfN0fKJp4mywRUYU'
            },
            body: JSON.stringify(
                {
                    contents: [
                        {
                        parts: [
                            {
                                "text": `I want you to generate social media  posts based on the raw text:${formData.rawText} \n                                for the following platforms:${formData.platforms.join(",")}. make sure tone of the post align with the platform.\n                                Output Structure:\n                                platform Name:[platformName]\n                                post:[postContent]\n                                `
                            }
                        ]
                        }
                    ]
                }
            )
        };

        try {
            const response = await fetch(url, options);
            const data = await response.json();
            setGeminiResponse(data.candidates[0].content.parts[0].text);
            console.log('Gemini Response:',data.candidates[0].content.parts[0].text);
            } catch (error) {
            console.error(error);
            }
    }catch{}
    }
    return(
        <div className="homepage-root">
          <header className="hp-header">
            <h1 className="hp-title">Social Media Posts Generator</h1>
            <p className="hp-subtitle">Paste your raw text and pick platforms — we'll craft posts that fit each audience.</p>
          </header>

          <main className="hp-main">
            <section className="hp-card">
              <form className="hp-form" onSubmit={e=>e.preventDefault()}>
                <label className="label" htmlFor="rawText">Enter Raw Text</label>
                <textarea className="input textarea" name="rawText" id="rawText" rows={8} onChange={e=>setFormData({...formData,rawText:e.target.value})} value={formData.rawText} placeholder="Paste your article, idea, or notes here"></textarea>

                <div className="platforms">
                  <span className="label">Platforms</span>
                  <div className="platform-list">
                    <label className="checkbox">
                      <input type="checkbox" name="platforms" value={"Linkedin"} onChange={(e)=>{
                          if(e.target.checked){
                              setFormData({
                                  ...formData,
                                  platforms:[...formData.platforms,e.target.value]
                              })
                          }else{
                              setFormData({
                                  ...formData,
                                  platforms:formData.platforms.filter((platform)=>platform!==e.target.value)
                              })
                          }
                      }} />
                      <span>LinkedIn</span>
                    </label>

                    <label className="checkbox">
                      <input type="checkbox" name="platforms" value={"Instagram"} onChange={(e)=>{                   
                           if(e.target.checked){
                              setFormData({
                                  ...formData,
                                  platforms:[...formData.platforms,e.target.value]
                              })
                          }else{
                              setFormData({
                                  ...formData,
                                  platforms:formData.platforms.filter((platform)=>platform!==e.target.value)
                              })
                          }
                      }} />
                      <span>Instagram</span>
                    </label>

                    <label className="checkbox">
                      <input type="checkbox" name="platforms" value={"Twitter"} onChange={(e)=>{                   
                          if(e.target.checked){
                              setFormData({
                                  ...formData,
                                  platforms:[...formData.platforms,e.target.value]
                              })
                          }else{
                              setFormData({
                                  ...formData,
                                  platforms:formData.platforms.filter((platform)=>platform!==e.target.value)
                              })
                          }
                      }} />
                      <span>Twitter</span>
                    </label>
                  </div>
                </div>

                <div className="actions">
                  <button className="btn primary" type="button" onClick={()=>{ContactGemini()}}>Generate Posts</button>
                  <button className="btn ghost" type="button" onClick={()=>{setFormData({rawText:"",platforms:[]});setGeminiResponse("")}}>Reset</button>
                </div>
              </form>
            </section>

            <aside className="hp-preview">
              <h3 className="preview-title">Generated Output</h3>
              {geminiResponse.length>0 ? (
                <pre className="preview-box">{geminiResponse}</pre>
              ) : (
                <p className="preview-empty">No content yet — generate some posts to see the output here.</p>
              )}
            </aside>
          </main>
        </div>
    )
}
export default HomePage;