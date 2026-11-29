<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    /**
     * RF18: imagen opcional para las ofertas publicadas por el empleador.
     */
    public function up(): void
    {
        Schema::table('ofertas', function (Blueprint $table) {
            $table->string('imagen')->nullable()->after('fecha_limite');
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::table('ofertas', function (Blueprint $table) {
            $table->dropColumn('imagen');
        });
    }
};
