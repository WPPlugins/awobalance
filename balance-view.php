<?php
if ( ! defined( 'ABSPATH' ) ) {
	exit;
}
?>
<div id="awobalance-root" data-theme="auto">
	<header class="amt-header no-print">
		<div>
			<div class="amt-brand-row">
				<h1>Awo<span>Mutabakat</span></h1>
				<span class="amt-plan-badge" id="amt-plan-badge">STUDIO 2.2.0</span>
				<span class="amt-blue-pill">⚖️ B2B Cari Hesap Bakiyesi, BA/BS Mutabakat Mektubu &amp; Canlı Onay Portalı</span>
			</div>
			<p class="amt-subtitle">Muhasebe ve Finans Departmanları İçin A4 Resmi Cari/BA-BS Mutabakat Mektubu (PDF), 600px E-Posta Bülteni ve Canlı Mutabakat Onay Stüdyosu</p>
		</div>
		<div class="amt-header-actions">
			<button type="button" id="amt-sync-awosign" class="amt-btn secondary">🔄 AwoSign'dan Kimlik Çek</button>
			<button type="button" id="amt-sync-awocrm" class="amt-btn secondary">👥 AwoCRM Müşterileri</button>
			<button type="button" id="amt-ai-note-btn" class="amt-btn gold">✨ AI Resmi Mutabakat Metni Yaz</button>
			<select id="amt-theme" aria-label="Görünüm Teması">
				<option value="auto">◐ Otomatik</option>
				<option value="dark">☾ Gece (Koyu)</option>
				<option value="light">☀ Gündüz (Açık)</option>
			</select>
			<button type="button" id="amt-save-wp" class="amt-btn primary">💾 Kaydet</button>
		</div>
	</header>

	<main class="amt-main">
		<!-- SOL PANEL -->
		<section class="amt-panel amt-editor no-print">
			<div class="amt-section-box">
				<div class="amt-section-head">
					<h2>📑 1. Mutabakat Türü, Dönem &amp; Bakiye Bilgileri</h2>
					<button type="button" id="amt-gen-code" class="amt-btn secondary" style="padding:5px 10px;font-size:11px">🎲 Yeni Kod</button>
				</div>
				<div class="amt-two">
					<div>
						<label for="amt-doc-type">Mutabakat Türü</label>
						<select id="amt-doc-type">
							<option value="cari">⚖️ Cari Hesap Bakiye Mutabakatı</option>
							<option value="babs">📊 BA / BS Fatura &amp; Tutar Mutabakatı</option>
							<option value="combined">🏛️ Birleşik Cari Bakiye + BA/BS Mutabakatı</option>
						</select>
					</div>
					<div>
						<label for="amt-code">Mutabakat Doğrulama Kodu</label>
						<input id="amt-code" value="MUT-2026-4890">
					</div>
				</div>
				<div class="amt-two">
					<div>
						<label for="amt-period">Mutabakat Dönemi / Tarihi</label>
						<input id="amt-period" value="31 Ekim 2026 İtibarıyla (2026/10)">
					</div>
					<div>
						<label for="amt-currency">Para Birimi &amp; Bakiye Yönü</label>
						<div class="amt-two">
							<select id="amt-currency">
								<option value="TRY">TRY (₺)</option>
								<option value="EUR">EUR (€)</option>
								<option value="USD">USD ($)</option>
								<option value="GBP">GBP (£)</option>
							</select>
							<select id="amt-direction">
								<option value="BORÇ (DEBIT)">BORÇLU (B)</option>
								<option value="ALACAK (CREDIT)">ALACAKLI (A)</option>
								<option value="SIFIR (0.00)">BAKİYE SIFIR</option>
							</select>
						</div>
					</div>
				</div>
				<div class="amt-two">
					<div>
						<label for="amt-amount">Net Mutabakat Bakiyesi</label>
						<input id="amt-amount" type="number" step="0.01" value="184500.00">
					</div>
					<div>
						<label for="amt-invoice-count">BA/BS Belge Adedi &amp; KDV Hariç Tutar</label>
						<input id="amt-invoice-count" value="6 Adet Fatura · 153.750,00 ₺">
					</div>
				</div>
			</div>

			<div class="amt-section-box">
				<div class="amt-section-head">
					<h2>🏢 2. Muhatap Cari Firma (Müşteri / Tedarikçi)</h2>
					<select id="amt-crm-select" style="width:auto;min-width:180px">
						<option value="">👥 AwoCRM'den Seç</option>
					</select>
				</div>
				<div class="amt-two">
					<div>
						<label for="amt-target-company">Muhatap Firma Unvanı</label>
						<input id="amt-target-company" value="Anadolu Endüstriyel Makine San. ve Tic. A.Ş.">
					</div>
					<div>
						<label for="amt-target-tax">Vergi Dairesi &amp; VKN</label>
						<input id="amt-target-tax" value="Marmara Kurumlar V.D. · 1040882910">
					</div>
				</div>
				<div class="amt-two">
					<div>
						<label for="amt-target-contact">Muhatap Muhasebe Yetkilisi / E-Posta</label>
						<input id="amt-target-contact" value="muhasebe@anadolumakine.com.tr">
					</div>
					<div>
						<label for="amt-status-select">Mutabakat Yanıt Durumu</label>
						<select id="amt-status-select">
							<option value="pending">⏳ Onay Bekliyor</option>
							<option value="approved">✅ Mutabıkız (Onaylandı)</option>
							<option value="disputed">⚠️ Fark Var / İncelemede</option>
						</select>
					</div>
				</div>
				<label for="amt-note">Resmi Mutabakat Metni &amp; Notlar (TTK m.94)</label>
				<textarea id="amt-note" rows="3"></textarea>
				<div class="amt-inline-row" style="margin-top:10px">
					<button type="button" id="amt-add-record-btn" class="amt-btn primary">➕ Bu Mutabakatı Canlı Sorgulama Listesine Kaydet</button>
				</div>
			</div>

			<div class="amt-section-box">
				<h2>🏛️ 3. Gönderen Şirket Kimliği, IBAN &amp; Kaşe/İmza</h2>
				<div class="amt-two">
					<div>
						<label for="amt-company">Gönderen Şirket Unvanı</label>
						<input id="amt-company" value="AWO Teknoloji ve Mühendislik A.Ş.">
					</div>
					<div>
						<label for="amt-tax">Vergi Dairesi &amp; VKN</label>
						<input id="amt-tax" value="Maslak V.D. · 1090847291">
					</div>
				</div>
				<div class="amt-two">
					<div>
						<label for="amt-iban">Resmi Banka &amp; IBAN</label>
						<input id="amt-iban" value="Garanti BBVA · TR32 0006 2000 1940 0006 2983 11">
					</div>
					<div>
						<label for="amt-sender-person">Mali İşler / Muhasebe Yetkilisi</label>
						<input id="amt-sender-person" value="SMMM / Finans Müdürü · muhasebe@awoscan.com">
					</div>
				</div>
			</div>
		</section>

		<!-- SAĞ PANEL -->
		<section class="amt-panel amt-preview">
			<div class="amt-tabs no-print">
				<button type="button" class="active" data-tab="pdf">📄 A4 Resmi Mutabakat Mektubu (PDF)</button>
				<button type="button" data-tab="email">✉️ 600px HTML Mutabakat E-Postası</button>
				<button type="button" data-tab="portal">🔍 Canlı Mutabakat Onay Portalı (`[awobalance_verify]`)</button>
			</div>

			<!-- TAB 1: A4 PDF -->
			<div id="amt-view-pdf" class="amt-stage">
				<div class="amt-stage-head no-print">
					<div>
						<h3>A4 Resmi Cari Hesap &amp; BA/BS Mutabakat Mektubu</h3>
						<small>TTK m.94 uyumlu, QR doğrulama kodlu, çift taraf kaşe/imza alanlı resmi A4 mutabakat formu.</small>
					</div>
					<button type="button" id="amt-print-btn" class="amt-btn primary">🖨️ A4 Mutabakat PDF Kaydet / Yazdır</button>
				</div>
				<div id="amt-sheet-preview" class="amt-sheet"></div>
			</div>

			<!-- TAB 2: 600px HTML EMAIL -->
			<div id="amt-view-email" class="amt-stage hidden no-print">
				<div class="amt-stage-head">
					<div>
						<h3>Outlook / Gmail / Kurumsal Webmail Uyumlu 600px HTML Mutabakat E-Postası</h3>
						<small>Tek tıkla HTML kodu kopyalayıp e-posta gövdesine yapıştırın.</small>
					</div>
					<button type="button" id="amt-copy-email-btn" class="amt-btn gold">📋 E-Posta HTML Kopyala</button>
				</div>
				<div id="amt-email-preview" style="background:#f8fafc;padding:20px;border-radius:12px;color:#0f172a"></div>
			</div>

			<!-- TAB 3: LIVE PORTAL -->
			<div id="amt-view-portal" class="amt-stage hidden no-print">
				<div class="amt-stage-head">
					<div>
						<h3>Müşteri / Tedarikçi Canlı Mutabakat Sorgulama &amp; Onay Ekranı</h3>
						<small>Karşı taraf mutabakat kodunu (`MUT-2026-...`) girerek bakiyeyi görüntüler ve tek tıkla "Mutabıkız" onayı verir.</small>
					</div>
				</div>
				<div class="amt-lookup-box">
					<div class="amt-inline-row">
						<input id="amt-lookup-input" value="MUT-2026-4890" placeholder="Mutabakat Kodu girin (Örn: MUT-2026-4890)" style="flex:1;padding:10px 14px;font-size:14px">
						<button type="button" id="amt-lookup-btn" class="amt-btn gold">🔍 Mutabakat Sorgula</button>
					</div>
					<div id="amt-lookup-result" style="margin-top:14px"></div>
					<h4 style="margin:18px 0 8px;font-size:13px;color:var(--amt-muted)">📋 Kayıtlı Dönem Mutabakatları</h4>
					<div id="amt-records-table"></div>
				</div>
			</div>

			<div id="amt-status" class="amt-status no-print" role="status" aria-live="polite"></div>
		</section>
	</main>

</div>