"use client";
import { useEffect, useState } from "react";
import { supabase } from "../../lib/supabase";

export default function Admin() {
  const [session, setSession] = useState(null);
  const [leads, setLeads] = useState([]);
  const [msg, setMsg] = useState("");

  useEffect(() => {
    supabase.auth.getSession().then(({ data }) => setSession(data.session));
    const { data: sub } = supabase.auth.onAuthStateChange((_e, s) => setSession(s));
    return () => sub.subscription.unsubscribe();
  }, []);
  useEffect(() => { if (session) load(); }, [session]);

  async function load() {
    const { data, error } = await supabase.from("leads").select("*").order("created_at", { ascending: false });
    if (error) setMsg("Could not load enquiries."); else setLeads(data);
  }
  async function login(e) {
    e.preventDefault();
    const f = new FormData(e.currentTarget);
    const { error } = await supabase.auth.signInWithPassword({ email: f.get("email"), password: f.get("password") });
    setMsg(error ? "Sign in failed. Check your details." : "");
  }
  async function setStatus(id, status) {
    await supabase.from("leads").update({ status }).eq("id", id);
    setLeads(leads.map((l) => (l.id === id ? { ...l, status } : l)));
  }

  return (
    <main className="wrap admin">
      <h1>Team dashboard</h1>
      {!session ? (
        <form onSubmit={login} style={{ maxWidth: 380 }}>
          <label>Email<input name="email" type="email" required autoComplete="username" /></label>
          <label>Password<input name="password" type="password" required autoComplete="current-password" /></label>
          <button className="btn">Sign in</button><p role="status">{msg}</p>
        </form>
      ) : (
        <>
          <button className="btn" onClick={() => supabase.auth.signOut()}>Sign out</button>
          <div className="scroll"><table><thead><tr><th>Date</th><th>Name</th><th>Email</th><th>Service</th><th>Message</th><th>Status</th></tr></thead>
            <tbody>{leads.map((l) => (
              <tr key={l.id}><td>{new Date(l.created_at).toLocaleDateString()}</td><td>{l.name}</td>
                <td><a href={`mailto:${l.email}`}>{l.email}</a></td><td>{l.service}</td><td>{l.message}</td>
                <td><select value={l.status} onChange={(e) => setStatus(l.id, e.target.value)}>
                  {["new", "contacted", "won", "lost"].map((s) => <option key={s}>{s}</option>)}</select></td></tr>
            ))}</tbody></table></div>
          <p role="status">{leads.length ? "" : msg || "No enquiries yet."}</p>
        </>
      )}
    </main>
  );
}
